/**
 * 心聆 - AI 聊天状态管理
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { get, post } from '../utils/request'

export const useChatStore = defineStore('chat', () => {
  // ===== 状态 =====
  const messages = ref([])        // 聊天记录
  const isLoading = ref(false)    // AI 是否正在回复
  const hasMore = ref(true)       // 是否有更多历史消息

  // ===== 计算属性 =====
  const messageCount = computed(() => messages.value.length)
  const lastMessage = computed(() => {
    return messages.value.length > 0
      ? messages.value[messages.value.length - 1]
      : null
  })

  // ===== 发送消息 =====
  async function sendMessage(content) {
    if (!content.trim() || isLoading.value) return

    // 添加用户消息到列表
    const userMsg = {
      role: 'user',
      content: content.trim(),
      timestamp: Date.now()
    }
    messages.value.push(userMsg)

    // 发送到后端
    isLoading.value = true
    try {
      const res = await post('/api/chat', {
        message: content.trim()
      })

      // 添加 AI 回复
      if (res.reply) {
        const aiMsg = {
          role: 'assistant',
          content: res.reply,
          timestamp: Date.now()
        }
        messages.value.push(aiMsg)
      }

      return res
    } catch (err) {
      // 发送失败，移除用户消息
      messages.value.pop()
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // ===== 加载历史消息 =====
  async function loadHistory(limit = 50) {
    try {
      const res = await get('/api/chat/history', { limit })
      if (res.history) {
        // 历史消息按时间正序
        messages.value = res.history.map(msg => ({
          ...msg,
          timestamp: msg.timestamp || Date.now()
        }))
        hasMore.value = res.history.length >= limit
      }
    } catch (err) {
      console.error('[ChatStore] 加载历史失败:', err)
    }
  }

  // ===== 加载更多历史 =====
  async function loadMore() {
    if (!hasMore.value || isLoading.value) return

    const oldestTime = messages.value.length > 0
      ? messages.value[0].timestamp
      : null

    try {
      const res = await get('/api/chat/history', {
        limit: 30,
        before: oldestTime
      })

      if (res.history?.length > 0) {
        const older = res.history.map(msg => ({
          ...msg,
          timestamp: msg.timestamp || Date.now()
        }))
        messages.value = [...older, ...messages.value]
        hasMore.value = res.history.length >= 30
      } else {
        hasMore.value = false
      }
    } catch (err) {
      console.error('[ChatStore] 加载更多失败:', err)
    }
  }

  // ===== 清除聊天记录 =====
  async function clearHistory() {
    try {
      await post('/api/chat/clear')
      messages.value = []
      hasMore.value = true
    } catch (err) {
      console.error('[ChatStore] 清除失败:', err)
      throw err
    }
  }

  // ===== 清空本地状态 =====
  function clear() {
    messages.value = []
    isLoading.value = false
    hasMore.value = true
  }

  return {
    messages,
    isLoading,
    hasMore,
    messageCount,
    lastMessage,
    sendMessage,
    loadHistory,
    loadMore,
    clearHistory,
    clear
  }
})
