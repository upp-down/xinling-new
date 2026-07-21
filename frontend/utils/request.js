/**
 * 心聆 - HTTP 请求工具
 *
 * 封装 uni.request，自动携带 JWT Token，
 * 统一处理错误和 Token 过期。
 */

import { getToken, removeToken } from './auth'

// 后端 API 基础地址
// H5 开发时通过 vite proxy 代理，App 环境使用实际地址
const BASE_URL = 'http://127.0.0.1:5000'

/**
 * 统一请求方法
 * @param {Object} options - 请求配置
 * @param {string} options.url - 接口路径（如 /api/auth/register）
 * @param {string} options.method - 请求方法 GET/POST/PUT/DELETE
 * @param {Object} options.data - 请求体数据
 * @param {Object} options.header - 自定义请求头
 * @param {boolean} options.showError - 是否自动显示错误提示（默认 true）
 * @returns {Promise} 返回响应数据
 */
export function request(options = {}) {
  return new Promise((resolve, reject) => {
    const {
      url,
      method = 'GET',
      data = {},
      header = {},
      showError = true
    } = options

    // 拼接完整 URL
    const fullUrl = url.startsWith('http') ? url : `${BASE_URL}${url}`

    // 自动携带 Token
    const token = getToken()
    const defaultHeader = {
      'Content-Type': 'application/json'
    }
    if (token) {
      defaultHeader['Authorization'] = `Bearer ${token}`
    }

    // 合并请求头
    const finalHeader = { ...defaultHeader, ...header }

    // 发起请求
    uni.request({
      url: fullUrl,
      method,
      data,
      header: finalHeader,
      timeout: 15000,

      success: (res) => {
        const { statusCode, data: responseData } = res

        // 2xx 成功
        if (statusCode >= 200 && statusCode < 300) {
          resolve(responseData)
          return
        }

        // 401 未授权 → Token 过期或无效
        if (statusCode === 401) {
          console.warn('[Request] Token 已过期，清除登录状态')
          removeToken()

          // 跳转到登录页
          const pages = getCurrentPages()
          const currentPage = pages[pages.length - 1]
          const currentPath = currentPage ? `/${currentPage.route}` : ''

          if (currentPath !== '/pages/login/login') {
            uni.showToast({
              title: '登录已过期，请重新登录',
              icon: 'none',
              duration: 2000
            })
            setTimeout(() => {
              uni.reLaunch({ url: '/pages/login/login' })
            }, 1500)
          }

          reject({ code: 401, message: '登录已过期' })
          return
        }

        // 其他错误
        const errMsg = responseData?.error || responseData?.message || `请求失败(${statusCode})`
        console.error(`[Request] ${method} ${url} → ${statusCode}:`, errMsg)

        if (showError) {
          uni.showToast({ title: errMsg, icon: 'none', duration: 2000 })
        }

        reject({ code: statusCode, message: errMsg, data: responseData })
      },

      fail: (err) => {
        console.error('[Request] 网络错误:', err)
        if (showError) {
          uni.showToast({ title: '网络连接失败，请检查网络', icon: 'none' })
        }
        reject({ code: -1, message: '网络连接失败' })
      }
    })
  })
}

// ===== 快捷方法 =====

export function get(url, data, options = {}) {
  return request({ url, method: 'GET', data, ...options })
}

export function post(url, data, options = {}) {
  return request({ url, method: 'POST', data, ...options })
}

export function put(url, data, options = {}) {
  return request({ url, method: 'PUT', data, ...options })
}

export function del(url, data, options = {}) {
  return request({ url, method: 'DELETE', data, ...options })
}

export default request
