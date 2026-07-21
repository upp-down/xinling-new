<template>
  <view class="page-container">
    <!-- 聊天消息列表 -->
    <scroll-view
      class="chat-list"
      scroll-y
      :scroll-into-view="scrollToId"
      scroll-with-animation
    >
      <!-- 加载更多 -->
      <view v-if="chatStore.hasMore" class="load-more" @tap="chatStore.loadMore()">
        <text class="load-more-text">{{ chatStore.isLoading ? '加载中...' : '加载更多' }}</text>
      </view>

      <!-- 消息列表 -->
      <view
        v-for="(msg, index) in chatStore.messages"
        :key="index"
        :id="'msg-' + index"
        class="message-item"
        :class="msg.role === 'user' ? 'message-user' : 'message-ai'"
      >
        <!-- AI 头像 -->
        <view v-if="msg.role === 'assistant'" class="avatar ai-avatar">
          <text class="avatar-text">🤖</text>
        </view>

        <!-- 消息气泡 -->
        <view class="bubble" :class="msg.role === 'user' ? 'bubble-user' : 'bubble-ai'">
          <text class="bubble-text">{{ msg.content }}</text>
        </view>

        <!-- 用户头像 -->
        <view v-if="msg.role === 'user'" class="avatar user-avatar">
          <text class="avatar-text">😊</text>
        </view>
      </view>

      <!-- AI 正在输入 -->
      <view v-if="chatStore.isLoading" class="message-item message-ai">
        <view class="avatar ai-avatar">
          <text class="avatar-text">🤖</text>
        </view>
        <view class="bubble bubble-ai">
          <view class="typing-dots">
            <view class="dot"></view>
            <view class="dot"></view>
            <view class="dot"></view>
          </view>
        </view>
      </view>

      <!-- 底部占位 -->
      <view class="bottom-spacer" id="bottom"></view>
    </scroll-view>

    <!-- 输入区域 -->
    <view class="input-area safe-area-bottom">
      <view class="input-wrapper">
        <input
          v-model="inputText"
          class="chat-input"
          placeholder="说点什么..."
          placeholder-class="placeholder"
          confirm-type="send"
          :disabled="chatStore.isLoading"
          @confirm="handleSend"
        />
        <view
          class="send-btn"
          :class="{ active: inputText.trim() }"
          @tap="handleSend"
        >
          <text class="send-text">发送</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, nextTick, watch, onMounted } from 'vue'
import { useChatStore } from '../../stores/chat'

const chatStore = useChatStore()

const inputText = ref('')
const scrollToId = ref('')

// 消息变化时自动滚动到底部
watch(() => chatStore.messages.length, () => {
  nextTick(() => {
    scrollToId.value = 'bottom'
  })
})

onMounted(() => {
  // 加载历史消息
  chatStore.loadHistory()
})

async function handleSend() {
  const text = inputText.value.trim()
  if (!text || chatStore.isLoading) return

  inputText.value = ''

  try {
    await chatStore.sendMessage(text)
  } catch (err) {
    uni.showToast({ title: err.message || '发送失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background: #F5F5F5;
  display: flex;
  flex-direction: column;
}

.chat-list {
  flex: 1;
  padding: 24rpx;
  padding-bottom: 16rpx;
}

.load-more {
  text-align: center;
  padding: 16rpx 0;
}

.load-more-text {
  font-size: 24rpx;
  color: #999;
}

.message-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 24rpx;

  &.message-user {
    justify-content: flex-end;
  }

  &.message-ai {
    justify-content: flex-start;
  }
}

.avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 36rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ai-avatar {
  background: #F0F0F0;
  margin-right: 16rpx;
}

.user-avatar {
  background: #FFE5E5;
  margin-left: 16rpx;
}

.avatar-text {
  font-size: 36rpx;
}

.bubble {
  max-width: 70%;
  padding: 20rpx 28rpx;
  border-radius: 24rpx;
  word-break: break-all;
}

.bubble-user {
  background: linear-gradient(135deg, #FF6B6B, #FF9B9B);
  border-radius: 24rpx 4rpx 24rpx 24rpx;

  .bubble-text {
    color: #FFFFFF;
  }
}

.bubble-ai {
  background: #FFFFFF;
  border-radius: 4rpx 24rpx 24rpx 24rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);

  .bubble-text {
    color: #333;
  }
}

.bubble-text {
  font-size: 28rpx;
  line-height: 1.6;
}

.typing-dots {
  display: flex;
  gap: 8rpx;
  padding: 8rpx 0;
}

.dot {
  width: 12rpx;
  height: 12rpx;
  background: #CCC;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out both;

  &:nth-child(1) { animation-delay: 0s; }
  &:nth-child(2) { animation-delay: 0.2s; }
  &:nth-child(3) { animation-delay: 0.4s; }
}

@keyframes typing {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.bottom-spacer {
  height: 20rpx;
}

.input-area {
  background: #FFFFFF;
  border-top: 1rpx solid #F0F0F0;
  padding: 16rpx 24rpx;
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.chat-input {
  flex: 1;
  height: 72rpx;
  background: #F5F5F5;
  border-radius: 36rpx;
  padding: 0 28rpx;
  font-size: 28rpx;
}

.placeholder {
  color: #CCC;
}

.send-btn {
  width: 120rpx;
  height: 72rpx;
  background: #DDD;
  border-radius: 36rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;

  &.active {
    background: linear-gradient(135deg, #FF6B6B, #FF9B9B);
  }
}

.send-text {
  font-size: 28rpx;
  font-weight: 500;
  color: #FFFFFF;
}
</style>
