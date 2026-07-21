/**
 * 心聆 - 认证工具
 *
 * 管理 JWT Token 的存储、读取、清除。
 * 使用 uni.setStorageSync / getStorageSync 实现持久化。
 */

const TOKEN_KEY = 'xinling_token'
const USER_KEY = 'xinling_user'

// ===== Token 管理 =====

/**
 * 获取 Token
 * @returns {string|null}
 */
export function getToken() {
  return uni.getStorageSync(TOKEN_KEY) || null
}

/**
 * 保存 Token
 * @param {string} token - JWT Token
 */
export function setToken(token) {
  uni.setStorageSync(TOKEN_KEY, token)
}

/**
 * 清除 Token
 */
export function removeToken() {
  uni.removeStorageSync(TOKEN_KEY)
}

/**
 * 是否已登录
 * @returns {boolean}
 */
export function isLoggedIn() {
  return !!getToken()
}

// ===== 用户信息缓存 =====

/**
 * 获取缓存的用户信息
 * @returns {Object|null}
 */
export function getCachedUser() {
  const raw = uni.getStorageSync(USER_KEY)
  if (raw) {
    try {
      return typeof raw === 'string' ? JSON.parse(raw) : raw
    } catch {
      return null
    }
  }
  return null
}

/**
 * 缓存用户信息
 * @param {Object} user - 用户对象
 */
export function setCachedUser(user) {
  uni.setStorageSync(USER_KEY, JSON.stringify(user))
}

/**
 * 清除用户信息缓存
 */
export function removeCachedUser() {
  uni.removeStorageSync(USER_KEY)
}

/**
 * 清除所有登录状态（Token + 用户信息）
 */
export function clearAuth() {
  removeToken()
  removeCachedUser()
}

/**
 * 跳转到登录页
 */
export function navigateToLogin() {
  uni.reLaunch({ url: '/pages/login/login' })
}
