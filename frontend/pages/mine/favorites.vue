<template>
  <view class="page-container">
    <view v-if="favoriteStore.favorites.length === 0" class="empty">
      <text class="empty-icon">❤️</text>
      <text class="empty-text">还没有收藏的歌曲</text>
      <text class="empty-hint">播放时点击 ❤️ 即可收藏</text>
    </view>

    <view
      v-for="(fav, index) in favoriteStore.favorites"
      :key="fav.id"
      class="fav-item"
      @tap="playFav(fav, index)"
    >
      <image
        class="fav-cover"
        :src="fav.cover_url || '/static/default-cover.png'"
        mode="aspectFill"
      />
      <view class="fav-info">
        <text class="fav-name text-ellipsis">{{ fav.song_name }}</text>
        <text class="fav-artist text-ellipsis">{{ fav.artist }}</text>
      </view>
      <view class="fav-action" @tap.stop="removeFav(fav)">
        <text class="fav-remove">✕</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from 'vue'
import { useFavoriteStore } from '../../stores/favorite'
import { useMusicStore } from '../../stores/music'

const favoriteStore = useFavoriteStore()
const musicStore = useMusicStore()

onMounted(() => {
  favoriteStore.fetchFavorites()
})

function playFav(fav, index) {
  musicStore.setPlaylist(favoriteStore.favorites, index)
}

function removeFav(fav) {
  uni.showModal({
    title: '提示',
    content: `确定取消收藏「${fav.song_name}」吗？`,
    success: async (res) => {
      if (res.confirm) {
        await favoriteStore.removeFavorite(fav.song_id)
        uni.showToast({ title: '已取消收藏', icon: 'none' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background: #F5F5F5;
  padding: 24rpx;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 200rpx;
}

.empty-icon {
  font-size: 80rpx;
  margin-bottom: 24rpx;
}

.empty-text {
  font-size: 30rpx;
  color: #666;
  margin-bottom: 12rpx;
}

.empty-hint {
  font-size: 24rpx;
  color: #999;
}

.fav-item {
  display: flex;
  align-items: center;
  background: #FFF;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 16rpx;
}

.fav-cover {
  width: 96rpx;
  height: 96rpx;
  border-radius: 12rpx;
  background: #EEE;
}

.fav-info {
  flex: 1;
  margin-left: 20rpx;
}

.fav-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  display: block;
}

.fav-artist {
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
  display: block;
}

.fav-action {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fav-remove {
  font-size: 28rpx;
  color: #CCC;
}
</style>
