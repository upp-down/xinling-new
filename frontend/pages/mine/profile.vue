<template>
  <view class="page-container">
    <!-- 头像 -->
    <view class="section card">
      <view class="profile-item" @tap="changeAvatar">
        <text class="item-label">头像</text>
        <view class="item-right">
          <image
            v-if="form.avatar_url"
            class="avatar-preview"
            :src="form.avatar_url"
            mode="aspectFill"
          />
          <text v-else class="avatar-placeholder">😊</text>
          <text class="arrow">›</text>
        </view>
      </view>
    </view>

    <!-- 基本信息 -->
    <view class="section card">
      <view class="profile-item">
        <text class="item-label">昵称</text>
        <input
          v-model="form.nickname"
          class="item-input"
          placeholder="请输入昵称"
          maxlength="12"
        />
      </view>

      <view class="profile-item">
        <text class="item-label">性别</text>
        <picker :value="genderIndex" :range="genderOptions" @change="onGenderChange">
          <text class="item-value">{{ genderOptions[genderIndex] || '未设置' }}</text>
        </picker>
      </view>

      <view class="profile-item">
        <text class="item-label">手机号</text>
        <text class="item-value disabled">{{ userStore.userInfo?.phone || '-' }}</text>
      </view>
    </view>

    <!-- 保存按钮 -->
    <view class="save-btn" @tap="handleSave">
      <text class="save-text">保存</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '../../stores/user'

const userStore = useUserStore()

const genderOptions = ['未设置', '男', '女']
const genderIndex = ref(0)

const form = ref({
  nickname: '',
  avatar_url: '',
  gender: ''
})

onMounted(() => {
  const user = userStore.userInfo || {}
  form.value.nickname = user.nickname || ''
  form.value.avatar_url = user.avatar_url || ''
  form.value.gender = user.gender || ''

  if (user.gender === 'male') genderIndex.value = 1
  else if (user.gender === 'female') genderIndex.value = 2
  else genderIndex.value = 0
})

function onGenderChange(e) {
  genderIndex.value = e.detail.value
  const genderMap = ['', 'male', 'female']
  form.value.gender = genderMap[genderIndex.value]
}

function changeAvatar() {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      form.value.avatar_url = res.tempFilePaths[0]
      // TODO: 上传头像到服务器
    }
  })
}

async function handleSave() {
  if (!form.value.nickname.trim()) {
    uni.showToast({ title: '请输入昵称', icon: 'none' })
    return
  }

  try {
    await userStore.updateProfile({
      nickname: form.value.nickname.trim(),
      gender: form.value.gender,
      avatar_url: form.value.avatar_url
    })
    uni.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => uni.navigateBack(), 1500)
  } catch (err) {
    uni.showToast({ title: err.message || '保存失败', icon: 'none' })
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background: #F5F5F5;
  padding: 24rpx;
}

.card {
  background: #FFF;
  border-radius: 24rpx;
  margin-bottom: 24rpx;
}

.profile-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 28rpx 32rpx;
  border-bottom: 1rpx solid #F5F5F5;

  &:last-child {
    border-bottom: none;
  }
}

.item-label {
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
}

.item-right {
  display: flex;
  align-items: center;
}

.avatar-preview {
  width: 80rpx;
  height: 80rpx;
  border-radius: 40rpx;
}

.avatar-placeholder {
  font-size: 48rpx;
}

.item-input {
  flex: 1;
  text-align: right;
  font-size: 28rpx;
  color: #333;
}

.item-value {
  font-size: 28rpx;
  color: #333;

  &.disabled {
    color: #999;
  }
}

.arrow {
  font-size: 32rpx;
  color: #CCC;
  margin-left: 12rpx;
}

.save-btn {
  margin-top: 48rpx;
  height: 96rpx;
  background: linear-gradient(135deg, #FF6B6B, #FF9B9B);
  border-radius: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.save-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #FFF;
}
</style>
