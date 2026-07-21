<template>
  <view class="login-page">
    <!-- Logo 区域 -->
    <view class="logo-section">
      <text class="logo-icon">🎵</text>
      <text class="logo-title">心聆</text>
      <text class="logo-desc">情绪感知音乐伴侣</text>
    </view>

    <!-- 表单区域 -->
    <view class="form-section">
      <!-- 手机号 -->
      <view class="input-group">
        <text class="input-label">手机号</text>
        <input
          v-model="phone"
          class="input-field"
          type="number"
          maxlength="11"
          placeholder="请输入手机号"
          placeholder-class="placeholder"
        />
      </view>

      <!-- 验证码（注册 / 验证码登录模式） -->
      <view v-if="mode !== 'password'" class="input-group">
        <view class="input-row">
          <text class="input-label">验证码</text>
          <text class="send-code" @tap="handleSendCode">
            {{ countdown > 0 ? `${countdown}s` : '发送验证码' }}
          </text>
        </view>
        <input
          v-model="code"
          class="input-field"
          type="number"
          maxlength="6"
          placeholder="请输入验证码"
          placeholder-class="placeholder"
        />
      </view>

      <!-- 密码（密码登录模式） -->
      <view v-if="mode === 'password'" class="input-group">
        <text class="input-label">密码</text>
        <input
          v-model="password"
          class="input-field"
          type="text"
          password
          placeholder="请输入密码"
          placeholder-class="placeholder"
        />
      </view>

      <!-- 昵称（注册模式） -->
      <view v-if="mode === 'register'" class="input-group">
        <text class="input-label">昵称</text>
        <input
          v-model="nickname"
          class="input-field"
          type="text"
          maxlength="12"
          placeholder="给自己取个名字吧"
          placeholder-class="placeholder"
        />
      </view>

      <!-- 提交按钮 -->
      <view class="btn-primary" @tap="handleSubmit">
        <text class="btn-text">{{ submitText }}</text>
      </view>

      <!-- 模式切换 -->
      <view class="mode-switch">
        <text class="switch-text" @tap="toggleMode">{{ switchText }}</text>
      </view>
    </view>

    <!-- 同意协议 -->
    <view class="agreement">
      <text class="agreement-text">
        登录即同意
        <text class="link">《用户协议》</text>
        和
        <text class="link">《隐私政策》</text>
      </text>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '../../stores/user'

const userStore = useUserStore()

// ===== 表单数据 =====
const phone = ref('')
const code = ref('')
const password = ref('')
const nickname = ref('')
const mode = ref('code') // 'code' | 'password' | 'register'
const countdown = ref(0)
const isSubmitting = ref(false)

// ===== 计算属性 =====
const submitText = computed(() => {
  const map = {
    code: '登录',
    password: '登录',
    register: '注册'
  }
  return map[mode.value]
})

const switchText = computed(() => {
  const map = {
    code: '密码登录',
    password: '验证码登录',
    register: '已有账号？去登录'
  }
  return map[mode.value]
})

// ===== 发送验证码 =====
let timer = null
async function handleSendCode() {
  if (countdown.value > 0) return
  if (!phone.value || phone.value.length !== 11) {
    uni.showToast({ title: '请输入正确的手机号', icon: 'none' })
    return
  }

  try {
    await userStore.sendCode(phone.value)
    uni.showToast({ title: '验证码已发送（开发模式：123456）', icon: 'none', duration: 3000 })

    // 开始倒计时
    countdown.value = 60
    timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)
  } catch (err) {
    uni.showToast({ title: err.message || '发送失败', icon: 'none' })
  }
}

// ===== 提交 =====
async function handleSubmit() {
  if (isSubmitting.value) return

  // 表单验证
  if (!phone.value || phone.value.length !== 11) {
    uni.showToast({ title: '请输入正确的手机号', icon: 'none' })
    return
  }

  isSubmitting.value = true

  try {
    if (mode.value === 'register') {
      if (!code.value || code.value.length !== 6) {
        uni.showToast({ title: '请输入验证码', icon: 'none' })
        return
      }
      if (!nickname.value.trim()) {
        uni.showToast({ title: '请输入昵称', icon: 'none' })
        return
      }
      await userStore.register({
        phone: phone.value,
        code: code.value,
        nickname: nickname.value.trim()
      })
    } else if (mode.value === 'code') {
      if (!code.value || code.value.length !== 6) {
        uni.showToast({ title: '请输入验证码', icon: 'none' })
        return
      }
      await userStore.loginByCode({
        phone: phone.value,
        code: code.value
      })
    } else {
      if (!password.value) {
        uni.showToast({ title: '请输入密码', icon: 'none' })
        return
      }
      await userStore.loginByPassword({
        phone: phone.value,
        password: password.value
      })
    }

    // 登录/注册成功
    uni.showToast({ title: '登录成功', icon: 'success' })
    setTimeout(() => {
      uni.switchTab({ url: '/pages/index/index' })
    }, 1000)
  } catch (err) {
    uni.showToast({ title: err.message || '操作失败', icon: 'none' })
  } finally {
    isSubmitting.value = false
  }
}

// ===== 切换模式 =====
function toggleMode() {
  if (mode.value === 'code') {
    mode.value = 'password'
  } else if (mode.value === 'password') {
    mode.value = 'register'
  } else {
    mode.value = 'code'
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #FFF5F5 0%, #FFFFFF 40%);
  padding: 0 48rpx;
  display: flex;
  flex-direction: column;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 180rpx;
  margin-bottom: 80rpx;
}

.logo-icon {
  font-size: 100rpx;
  margin-bottom: 16rpx;
}

.logo-title {
  font-size: 56rpx;
  font-weight: 700;
  color: #FF6B6B;
}

.logo-desc {
  font-size: 26rpx;
  color: #999;
  margin-top: 8rpx;
}

.form-section {
  flex: 1;
}

.input-group {
  margin-bottom: 32rpx;
}

.input-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.input-label {
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
  margin-bottom: 16rpx;
  display: block;
}

.send-code {
  font-size: 26rpx;
  color: #FF6B6B;
  font-weight: 500;
}

.input-field {
  width: 100%;
  height: 96rpx;
  background: #F8F8F8;
  border-radius: 16rpx;
  padding: 0 24rpx;
  font-size: 30rpx;
  color: #333;
}

.placeholder {
  color: #CCCCCC;
}

.btn-primary {
  margin-top: 48rpx;
  height: 96rpx;
  background: linear-gradient(135deg, #FF6B6B, #FF9B9B);
  border-radius: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;

  &:active {
    opacity: 0.85;
  }
}

.btn-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #FFFFFF;
}

.mode-switch {
  margin-top: 32rpx;
  text-align: center;
}

.switch-text {
  font-size: 26rpx;
  color: #FF6B6B;
}

.agreement {
  padding-bottom: 64rpx;
  text-align: center;
}

.agreement-text {
  font-size: 22rpx;
  color: #999;
}

.link {
  color: #FF6B6B;
}
</style>
