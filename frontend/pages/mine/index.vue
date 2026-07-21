<template>
  <view class="page-container">
    <!-- 用户信息卡片 -->
    <view class="user-card">
      <view class="user-info" @tap="goToProfile">
        <view class="avatar">
          <image
            v-if="userStore.avatarUrl"
            class="avatar-img"
            :src="userStore.avatarUrl"
            mode="aspectFill"
          />
          <text v-else class="avatar-emoji">😊</text>
        </view>
        <view class="user-meta">
          <text class="user-name">{{ userStore.nickname }}</text>
          <text class="user-id">ID: {{ userStore.userId || '未登录' }}</text>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>

    <!-- 功能列表 -->
    <view class="menu-section">
      <view class="menu-item" @tap="goTo('/pages/mine/favorites')">
        <text class="menu-icon">❤️</text>
        <text class="menu-label">我的收藏</text>
        <text class="menu-count">{{ favoriteStore.favoriteCount }}</text>
        <text class="arrow">›</text>
      </view>

      <view class="menu-item" @tap="goTo('/pages/questionnaire/index')">
        <text class="menu-icon">📋</text>
        <text class="menu-label">心理测评</text>
        <text class="menu-desc">SAS / SDS</text>
        <text class="arrow">›</text>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-item" @tap="handleClearChat">
        <text class="menu-icon">🗑️</text>
        <text class="menu-label">清除聊天记录</text>
        <text class="arrow">›</text>
      </view>
    </view>

    <view class="menu-section">
      <view class="menu-item" @tap="handleLogout">
        <text class="menu-icon">🚪</text>
        <text class="menu-label logout-text">退出登录</text>
        <text class="arrow">›</text>
      </view>
    </view>

    <!-- 版本信息 -->
    <view class="version-info">
      <text class="version-text">心聆 v1.0.0</text>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from 'vue'
import { useUserStore } from '../../stores/user'
import { useFavoriteStore } from '../../stores/favorite'
import { useChatStore } from '../../stores/chat'

const userStore = useUserStore()
const favoriteStore = useFavoriteStore()
const chatStore = useChatStore()

onMounted(() => {
  // 加载收藏数量
  favoriteStore.fetchFavorites({ page_size: 1 })
})

function goToProfile() {
  uni.navigateTo({ url: '/pages/mine/profile' })
}

function goTo(url) {
  uni.navigateTo({ url })
}

function handleClearChat() {
  uni.showModal({
    title: '提示',
    content: '确定清除所有聊天记录吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          await chatStore.clearHistory()
          uni.showToast({ title: '已清除', icon: 'success' })
        } catch {
          uni.showToast({ title: '清除失败', icon: 'none' })
        }
      }
    }
  })
}

function handleLogout() {
  uni.showModal({
    title: '提示',
    content: '确定退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        userStore.logout()
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background: #F5F5F5;
}

.user-card {
  background: linear-gradient(135deg, #FF6B6B, #FF9B9B);
  padding: 48rpx 32rpx;
  margin-bottom: 24rpx;
}

.user-info {
  display: flex;
  align-items: center;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 60rpx;
  background: rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.avatar-img {
  width: 120rpx;
  height: 120rpx;
}

.avatar-emoji {
  font-size: 56rpx;
}

.user-meta {
  flex: 1;
  margin-left: 24rpx;
}

.user-name {
  font-size: 36rpx;
  font-weight: 600;
  color: #FFFFFF;
  display: block;
}

.user-id {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8rpx;
  display: block;
}

.arrow {
  font-size: 36rpx;
  color: #CCC;
}

.menu-section {
  background: #FFFFFF;
  border-radius: 24rpx;
  margin: 0 24rpx 24rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 28rpx 32rpx;
  border-bottom: 1rpx solid #F5F5F5;

  &:last-child {
    border-bottom: none;
  }
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
}

.menu-label {
  flex: 1;
  font-size: 28rpx;
  color: #333;
}

.menu-count {
  font-size: 26rpx;
  color: #999;
  margin-right: 12rpx;
}

.menu-desc {
  font-size: 24rpx;
  color: #999;
  margin-right: 12rpx;
}

.logout-text {
  color: #FF4D4F;
}

.version-info {
  text-align: center;
  padding: 48rpx 0;
}

.version-text {
  font-size: 24rpx;
  color: #CCC;
}
</style>
