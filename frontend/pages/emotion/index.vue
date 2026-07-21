<template>
  <view class="page-container">
    <!-- 今日情绪 -->
    <view class="today-section card">
      <text class="section-title">今天的心情</text>
      <view class="emoji-grid">
        <view
          v-for="item in emotionOptions"
          :key="item.type"
          class="emoji-item"
          :class="{ active: selectedEmotion === item.type }"
          @tap="selectEmotion(item.type)"
        >
          <text class="emoji">{{ item.emoji }}</text>
          <text class="emoji-label">{{ item.label }}</text>
        </view>
      </view>

      <!-- 备注 -->
      <input
        v-model="note"
        class="note-input"
        placeholder="记录此刻的心情..."
        placeholder-class="placeholder"
        maxlength="200"
      />

      <!-- 保存按钮 -->
      <view class="save-btn" @tap="saveMood">
        <text class="save-text">记录心情</text>
      </view>
    </view>

    <!-- 情绪统计 -->
    <view class="stats-section card">
      <text class="section-title">近7天情绪分布</text>
      <view class="stats-bar">
        <view
          v-for="item in emotionOptions"
          :key="'stat-' + item.type"
          class="stat-item"
        >
          <view class="stat-bar" :style="{ height: getBarHeight(item.type) + 'rpx' }">
            <text class="stat-count">{{ getStatCount(item.type) }}</text>
          </view>
          <text class="stat-emoji">{{ item.emoji }}</text>
        </view>
      </view>
    </view>

    <!-- 最近记录 -->
    <view class="history-section card">
      <text class="section-title">最近记录</text>
      <view v-if="emotionStore.moods.length === 0" class="empty">
        <text class="empty-text">还没有记录，快去记录今天的心情吧~</text>
      </view>
      <view
        v-for="mood in recentMoods"
        :key="mood.id"
        class="history-item"
      >
        <text class="history-emoji">{{ getEmoji(mood.emotion_type) }}</text>
        <view class="history-info">
          <text class="history-label">{{ getLabel(mood.emotion_type) }}</text>
          <text class="history-note text-ellipsis">{{ mood.note || '无备注' }}</text>
          <text class="history-time">{{ formatTime(mood.created_at) }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useEmotionStore } from '../../stores/emotion'

const emotionStore = useEmotionStore()

const selectedEmotion = ref('')
const note = ref('')

const emotionOptions = [
  { type: 'happy', emoji: '😊', label: '开心' },
  { type: 'calm', emoji: '😌', label: '平静' },
  { type: 'sad', emoji: '😢', label: '难过' },
  { type: 'anxious', emoji: '😰', label: '焦虑' },
  { type: 'angry', emoji: '😠', label: '生气' }
]

const recentMoods = computed(() => emotionStore.moods.slice(0, 10))

onMounted(() => {
  emotionStore.fetchMoods({ page_size: 20 })
  emotionStore.fetchStats(7)
})

function selectEmotion(type) {
  selectedEmotion.value = type
}

async function saveMood() {
  if (!selectedEmotion.value) {
    uni.showToast({ title: '请选择今天的心情', icon: 'none' })
    return
  }

  try {
    await emotionStore.saveMood({
      emotion_type: selectedEmotion.value,
      note: note.value
    })
    uni.showToast({ title: '记录成功', icon: 'success' })
    selectedEmotion.value = ''
    note.value = ''
  } catch (err) {
    uni.showToast({ title: err.message || '记录失败', icon: 'none' })
  }
}

function getEmoji(type) {
  return emotionOptions.find(e => e.type === type)?.emoji || '🎵'
}

function getLabel(type) {
  return emotionOptions.find(e => e.type === type)?.label || '未知'
}

function getStatCount(type) {
  return emotionStore.stats?.[type] || 0
}

function getBarHeight(type) {
  const count = getStatCount(type)
  const max = Math.max(...emotionOptions.map(e => getStatCount(e.type)), 1)
  return Math.max(20, (count / max) * 160)
}

function formatTime(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background: #F5F5F5;
  padding: 24rpx;
  padding-bottom: 180rpx;
}

.card {
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 24rpx;
  display: block;
}

.emoji-grid {
  display: flex;
  justify-content: space-around;
  margin-bottom: 32rpx;
}

.emoji-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx;
  border-radius: 16rpx;
  transition: all 0.2s;

  &.active {
    background: #FFF5F5;
    transform: scale(1.1);
  }
}

.emoji {
  font-size: 56rpx;
  margin-bottom: 8rpx;
}

.emoji-label {
  font-size: 24rpx;
  color: #666;
}

.note-input {
  width: 100%;
  height: 80rpx;
  background: #F8F8F8;
  border-radius: 12rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
  margin-bottom: 24rpx;
}

.placeholder {
  color: #CCC;
}

.save-btn {
  height: 80rpx;
  background: linear-gradient(135deg, #FF6B6B, #FF9B9B);
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.save-text {
  font-size: 30rpx;
  font-weight: 600;
  color: #FFF;
}

.stats-bar {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  height: 200rpx;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-bar {
  width: 60rpx;
  background: linear-gradient(180deg, #FF9B9B, #FF6B6B);
  border-radius: 8rpx 8rpx 0 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 8rpx;
  min-height: 20rpx;
}

.stat-count {
  font-size: 20rpx;
  color: #FFF;
}

.stat-emoji {
  font-size: 32rpx;
  margin-top: 8rpx;
}

.empty {
  padding: 48rpx 0;
  text-align: center;
}

.empty-text {
  font-size: 26rpx;
  color: #999;
}

.history-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #F0F0F0;

  &:last-child {
    border-bottom: none;
  }
}

.history-emoji {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.history-info {
  flex: 1;
}

.history-label {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  display: block;
}

.history-note {
  font-size: 24rpx;
  color: #999;
  margin-top: 4rpx;
  display: block;
}

.history-time {
  font-size: 22rpx;
  color: #CCC;
  margin-top: 4rpx;
  display: block;
}
</style>
