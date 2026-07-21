/**
 * 心聆 - 用户状态管理
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { post, get, put } from '../utils/request'
import {
  getToken, setToken, removeToken,
  getCachedUser, setCachedUser, removeCachedUser,
  clearAuth
} from '../utils/auth'

export const useUserStore = defineStore('user', () => {
  // ===== 状态 =====
  const token = ref(getToken())
  const userInfo = ref(getCachedUser())

  // ===== 计算属性 =====
  const isLoggedIn = computed(() => !!token.value)
  const userId = computed(() => userInfo.value?.user_id || '')
  const nickname = computed(() => userInfo.value?.nickname || '心聆用户')
  const avatarUrl = computed(() => userInfo.value?.avatar_url || '')

  // ===== 登录状态检查 =====
  function checkLogin() {
    const savedToken = getToken()
    const savedUser = getCachedUser()

    if (savedToken) {
      token.value = savedToken
      // 有 Token 但没有用户信息，尝试获取
      if (!savedUser) {
        fetchProfile()
      }
    }
  }

  // ===== 发送验证码 =====
  async function sendCode(phone) {
    return await post('/api/auth/send-code', { phone })
  }

  // ===== 注册 =====
  async function register({ phone, code, nickname }) {
    const res = await post('/api/auth/register', { phone, code, nickname })

    // 注册成功后自动登录
    if (res.token) {
      token.value = res.token
      setToken(res.token)

      // 缓存基础用户信息
      const user = { user_id: res.user_id, phone, nickname }
      userInfo.value = user
      setCachedUser(user)
    }

    return res
  }

  // ===== 密码登录 =====
  async function loginByPassword({ phone, password }) {
    const res = await post('/api/auth/login', { phone, password })

    if (res.token) {
      token.value = res.token
      setToken(res.token)

      const user = { user_id: res.user_id, phone }
      userInfo.value = user
      setCachedUser(user)

      // 登录后获取完整用户信息
      await fetchProfile()
    }

    return res
  }

  // ===== 验证码登录 =====
  async function loginByCode({ phone, code }) {
    const res = await post('/api/auth/login-by-code', { phone, code })

    if (res.token) {
      token.value = res.token
      setToken(res.token)

      const user = { user_id: res.user_id, phone }
      userInfo.value = user
      setCachedUser(user)

      await fetchProfile()
    }

    return res
  }

  // ===== 获取用户信息 =====
  async function fetchProfile() {
    try {
      const res = await get('/api/auth/profile')
      if (res.user) {
        userInfo.value = res.user
        setCachedUser(res.user)
      }
      return res.user
    } catch (err) {
      console.error('[UserStore] 获取用户信息失败:', err)
      return null
    }
  }

  // ===== 更新用户信息 =====
  async function updateProfile(data) {
    const res = await put('/api/auth/profile', data)
    if (res.user) {
      userInfo.value = res.user
      setCachedUser(res.user)
    }
    return res
  }

  // ===== 退出登录 =====
  function logout() {
    token.value = null
    userInfo.value = null
    clearAuth()
    uni.reLaunch({ url: '/pages/login/login' })
  }

  return {
    // 状态
    token,
    userInfo,
    // 计算属性
    isLoggedIn,
    userId,
    nickname,
    avatarUrl,
    // 方法
    checkLogin,
    sendCode,
    register,
    loginByPassword,
    loginByCode,
    fetchProfile,
    updateProfile,
    logout
  }
})
