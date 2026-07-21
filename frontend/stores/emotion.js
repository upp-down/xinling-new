/**
 * 心聆 - 情绪数据状态管理
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { get, post, del } from '../utils/request'

export const useEmotionStore = defineStore('emotion', () => {
  // ===== 状态 =====
  const moods = ref([])           // 情绪记录列表
  const todayMood = ref(null)     // 今日情绪
  const stats = ref(null)         // 情绪统计

  // ===== 计算属性 =====
  const moodCount = computed(() => moods.value.length)

  // ===== 记录情绪 =====
  async function saveMood({ emotion_type, note }) {
    const res = await post('/api/mood', { emotion_type, note })
    // 本地添加
    if (res.mood) {
      moods.value.unshift(res.mood)
      todayMood.value = res.mood
    }
    return res
  }

  // ===== 获取情绪列表 =====
  async function fetchMoods({ page = 1, page_size = 20 } = {}) {
    const res = await get('/api/mood', { page, page_size })
    if (page === 1) {
      moods.value = res.moods || []
    } else {
      moods.value.push(...(res.moods || []))
    }
    return res
  }

  // ===== 获取今日情绪 =====
  async function fetchTodayMood() {
    try {
      const res = await get('/api/mood/today')
      todayMood.value = res.mood || null
      return todayMood.value
    } catch {
      todayMood.value = null
      return null
    }
  }

  // ===== 删除情绪记录 =====
  async function deleteMood(moodId) {
    await del(`/api/mood/${moodId}`)
    moods.value = moods.value.filter(m => m.id !== moodId)
    if (todayMood.value?.id === moodId) {
      todayMood.value = null
    }
  }

  // ===== 获取情绪统计 =====
  async function fetchStats(days = 30) {
    const res = await get('/api/mood/stats', { days })
    stats.value = res.stats || null
    return stats.value
  }

  // ===== 清空数据 =====
  function clear() {
    moods.value = []
    todayMood.value = null
    stats.value = null
  }

  return {
    moods,
    todayMood,
    stats,
    moodCount,
    saveMood,
    fetchMoods,
    fetchTodayMood,
    deleteMood,
    fetchStats,
    clear
  }
})
