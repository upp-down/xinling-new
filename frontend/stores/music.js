/**
 * 心聆 - 音乐播放状态管理
 *
 * 使用 uni.createInnerAudioContext() 实现音频播放。
 * 管理播放状态、播放列表、播放模式。
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 播放模式枚举
export const PLAY_MODE = {
  LIST: 'list',       // 列表循环
  SINGLE: 'single',   // 单曲循环
  RANDOM: 'random'    // 随机播放
}

export const useMusicStore = defineStore('music', () => {
  // ===== 播放器实例 =====
  let audioContext = null

  // ===== 状态 =====
  const playlist = ref([])           // 播放列表
  const currentIndex = ref(-1)       // 当前播放索引
  const isPlaying = ref(false)       // 是否正在播放
  const currentTime = ref(0)         // 当前播放时间（秒）
  const duration = ref(0)            // 总时长（秒）
  const playMode = ref(PLAY_MODE.LIST) // 播放模式

  // ===== 计算属性 =====
  const currentTrack = computed(() => {
    if (currentIndex.value >= 0 && currentIndex.value < playlist.value.length) {
      return playlist.value[currentIndex.value]
    }
    return null
  })

  const progress = computed(() => {
    if (duration.value <= 0) return 0
    return (currentTime.value / duration.value) * 100
  })

  // ===== 初始化播放器 =====
  function initAudio() {
    if (audioContext) return

    audioContext = uni.createInnerAudioContext()
    audioContext.autoplay = false

    // 监听事件
    audioContext.onPlay(() => {
      isPlaying.value = true
    })

    audioContext.onPause(() => {
      isPlaying.value = false
    })

    audioContext.onStop(() => {
      isPlaying.value = false
      currentTime.value = 0
    })

    audioContext.onEnded(() => {
      isPlaying.value = false
      // 自动播放下一首
      playNext()
    })

    audioContext.onTimeUpdate(() => {
      currentTime.value = audioContext.currentTime || 0
      duration.value = audioContext.duration || 0
    })

    audioContext.onError((err) => {
      console.error('[Music] 播放错误:', err)
      isPlaying.value = false
      uni.showToast({ title: '播放失败', icon: 'none' })
    })

    console.log('[Music] 播放器初始化完成')
  }

  // ===== 播放指定歌曲 =====
  function play(track, index) {
    initAudio()

    // 如果传入了索引，更新当前索引
    if (typeof index === 'number') {
      currentIndex.value = index
    }

    // 更新播放列表（如果传入的是单首歌且列表为空）
    if (track && playlist.value.length === 0) {
      playlist.value = [track]
      currentIndex.value = 0
    }

    // 设置音频源并播放
    const target = track || currentTrack.value
    if (target?.url) {
      audioContext.src = target.url
      audioContext.play()
    } else if (target?.song_id) {
      // 没有直接 URL，需要通过 API 获取（后续实现）
      console.warn('[Music] 需要通过 API 获取播放链接:', target.song_id)
    }
  }

  // ===== 暂停 =====
  function pause() {
    if (audioContext) {
      audioContext.pause()
    }
  }

  // ===== 恢复播放 =====
  function resume() {
    if (audioContext) {
      audioContext.play()
    }
  }

  // ===== 切换播放/暂停 =====
  function togglePlay() {
    if (isPlaying.value) {
      pause()
    } else {
      resume()
    }
  }

  // ===== 上一首 =====
  function playPrev() {
    if (playlist.value.length === 0) return

    let newIndex
    if (playMode.value === PLAY_MODE.RANDOM) {
      newIndex = Math.floor(Math.random() * playlist.value.length)
    } else {
      newIndex = (currentIndex.value - 1 + playlist.value.length) % playlist.value.length
    }

    currentIndex.value = newIndex
    play(playlist.value[newIndex])
  }

  // ===== 下一首 =====
  function playNext() {
    if (playlist.value.length === 0) return

    let newIndex
    if (playMode.value === PLAY_MODE.SINGLE) {
      newIndex = currentIndex.value // 单曲循环，不换索引
    } else if (playMode.value === PLAY_MODE.RANDOM) {
      newIndex = Math.floor(Math.random() * playlist.value.length)
    } else {
      newIndex = (currentIndex.value + 1) % playlist.value.length
    }

    currentIndex.value = newIndex
    play(playlist.value[newIndex])
  }

  // ===== 跳转到指定时间 =====
  function seekTo(time) {
    if (audioContext) {
      audioContext.seek(time)
    }
  }

  // ===== 设置播放列表 =====
  function setPlaylist(tracks, startIndex = 0) {
    playlist.value = tracks
    currentIndex.value = startIndex
    if (tracks.length > 0) {
      play(tracks[startIndex])
    }
  }

  // ===== 切换播放模式 =====
  function togglePlayMode() {
    const modes = [PLAY_MODE.LIST, PLAY_MODE.SINGLE, PLAY_MODE.RANDOM]
    const modeNames = {
      [PLAY_MODE.LIST]: '列表循环',
      [PLAY_MODE.SINGLE]: '单曲循环',
      [PLAY_MODE.RANDOM]: '随机播放'
    }
    const currentIdx = modes.indexOf(playMode.value)
    const nextIdx = (currentIdx + 1) % modes.length
    playMode.value = modes[nextIdx]

    uni.showToast({
      title: modeNames[playMode.value],
      icon: 'none',
      duration: 1000
    })
  }

  // ===== 销毁播放器 =====
  function destroy() {
    if (audioContext) {
      audioContext.destroy()
      audioContext = null
    }
  }

  return {
    // 状态
    playlist,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    playMode,
    // 计算属性
    currentTrack,
    progress,
    // 方法
    initAudio,
    play,
    pause,
    resume,
    togglePlay,
    playPrev,
    playNext,
    seekTo,
    setPlaylist,
    togglePlayMode,
    destroy
  }
})
