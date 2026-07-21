/**
 * 心聆 - 收藏状态管理
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { get, post, del } from '../utils/request'

export const useFavoriteStore = defineStore('favorite', () => {
  // ===== 状态 =====
  const favorites = ref([])

  // ===== 计算属性 =====
  const favoriteCount = computed(() => favorites.value.length)

  // ===== 检查是否已收藏 =====
  function isFavorited(songId) {
    return favorites.value.some(f => f.song_id === songId)
  }

  // ===== 收藏/取消收藏 =====
  async function toggleFavorite(song) {
    if (isFavorited(song.song_id)) {
      await removeFavorite(song.song_id)
      return false
    } else {
      await addFavorite(song)
      return true
    }
  }

  // ===== 添加收藏 =====
  async function addFavorite(song) {
    const res = await post('/api/favorites', {
      song_id: song.song_id,
      song_name: song.song_name || song.name,
      artist: song.artist || song.ar?.map(a => a.name).join(', '),
      album: song.album || song.al?.name,
      cover_url: song.cover_url || song.al?.picUrl,
      duration: song.duration || song.dt
    })
    // 本地添加
    if (res.favorite) {
      favorites.value.unshift(res.favorite)
    }
    return res
  }

  // ===== 取消收藏 =====
  async function removeFavorite(songId) {
    await del(`/api/favorites/${songId}`)
    favorites.value = favorites.value.filter(f => f.song_id !== songId)
  }

  // ===== 获取收藏列表 =====
  async function fetchFavorites({ page = 1, page_size = 50 } = {}) {
    const res = await get('/api/favorites', { page, page_size })
    if (page === 1) {
      favorites.value = res.favorites || []
    } else {
      favorites.value.push(...(res.favorites || []))
    }
    return res
  }

  // ===== 清空 =====
  function clear() {
    favorites.value = []
  }

  return {
    favorites,
    favoriteCount,
    isFavorited,
    toggleFavorite,
    addFavorite,
    removeFavorite,
    fetchFavorites,
    clear
  }
})
