<template>
  <view class="page-container">
    <!-- 顶部导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <text class="nav-title">心聆</text>
        <text class="nav-subtitle">情绪感知音乐伴侣</text>
      </view>
    </view>

    <!-- 内容区域 -->
    <view class="content" :style="{ paddingTop: navHeight + 'px' }">
      <!-- 今日情绪卡片 -->
      <view class="card mood-card" @tap="goToEmotion">
        <view class="mood-header">
          <text class="mood-label">今日情绪</text>
          <text class="mood-time">{{ todayStr }}</text>
        </view>
        <view class="mood-body">
          <text class="mood-emoji">{{ moodEmoji }}</text>
          <text class="mood-text">{{ moodText }}</text>
        </view>
      </view>

      <!-- 推荐音乐 -->
      <view class="section">
        <text class="section-title">为你推荐</text>
        <view class="music-list">
          <view
            v-for="(song, index) in recommendList"
            :key="song.id"
            class="music-item"
            @tap="playSong(song, index)"
          >
            <image class="music-cover" :src="song.cover" mode="aspectFill" />
            <view class="music-info">
              <text class="music-name text-ellipsis">{{ song.name }}</text>
              <text class="music-artist text-ellipsis">{{ song.artist }}</text>
            </view>
            <view class="music-play">
              <text class="play-icon">▶</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../../stores/user'
import { useEmotionStore } from '../../stores/emotion'
import { useMusicStore } from '../../stores/music'

const userStore = useUserStore()
const emotionStore = useEmotionStore()
const musicStore = useMusicStore()

// 状态栏高度
const statusBarHeight = ref(0)
const navHeight = ref(0)

// 今日日期
const todayStr = computed(() => {
  const d = new Date()
  return `${d.getMonth() + 1}月${d.getDate()}日`
})

// 情绪显示
const moodEmoji = computed(() => {
  const emojiMap = {
    happy: '😊',
    calm: '😌',
    sad: '😢',
    anxious: '😰',
    angry: '😠'
  }
  return emojiMap[emotionStore.todayMood?.emotion_type] || '🎵'
})

const moodText = computed(() => {
  const textMap = {
    happy: '开心',
    calm: '平静',
    sad: '难过',
    anxious: '焦虑',
    angry: '生气'
  }
  return textMap[emotionStore.todayMood?.emotion_type] || '记录今天的心情'
})

// 推荐列表（占位数据）
const recommendList = ref([
  { id: 1, name: '晴天', artist: '周杰伦', cover: '/static/default-cover.png' },
  { id: 2, name: '稻香', artist: '周杰伦', cover: '/static/default-cover.png' },
  { id: 3, name: '起风了', artist: '买辣椒也用券', cover: '/static/default-cover.png' },
  { id: 4, name: '光年之外', artist: '邓紫棋', cover: '/static/default-cover.png' },
  { id: 5, name: '平凡之路', artist: '朴树', cover: '/static/default-cover.png' }
])

onMounted(() => {
  // 获取状态栏高度
  const sysInfo = uni.getSystemInfoSync()
  statusBarHeight.value = sysInfo.statusBarHeight || 0
  navHeight.value = statusBarHeight.value + 44

  // 加载今日情绪
  emotionStore.fetchTodayMood()
})

function goToEmotion() {
  uni.switchTab({ url: '/pages/emotion/index' })
}

function playSong(song, index) {
  musicStore.setPlaylist(recommendList.value, index)
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background: #F5F5F5;
}

.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: linear-gradient(135deg, #FF6B6B, #FF9B9B);
}

.nav-content {
  height: 88rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 32rpx;
}

.nav-title {
  font-size: 40rpx;
  font-weight: 700;
  color: #FFFFFF;
}

.nav-subtitle {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
}

.content {
  padding: 24rpx;
}

.mood-card {
  margin-bottom: 32rpx;
}

.mood-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16rpx;
}

.mood-label {
  font-size: 28rpx;
  font-weight: 600;
  color: #333;
}

.mood-time {
  font-size: 24rpx;
  color: #999;
}

.mood-body {
  display: flex;
  align-items: center;
}

.mood-emoji {
  font-size: 64rpx;
  margin-right: 24rpx;
}

.mood-text {
  font-size: 32rpx;
  color: #666;
}

.section {
  margin-bottom: 32rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 24rpx;
}

.music-item {
  display: flex;
  align-items: center;
  background: #FFFFFF;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 16rpx;
}

.music-cover {
  width: 96rpx;
  height: 96rpx;
  border-radius: 12rpx;
  background: #EEEEEE;
}

.music-info {
  flex: 1;
  margin-left: 20rpx;
}

.music-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  display: block;
}

.music-artist {
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
  display: block;
}

.music-play {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-icon {
  font-size: 28rpx;
  color: #FF6B6B;
}
</style>
