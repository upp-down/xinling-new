<script>
import { useUserStore } from './stores/user'

// 不需要登录即可访问的页面
const PUBLIC_PAGES = [
  'pages/login/login'
]

export default {
  onLaunch() {
    console.log('[App] 心聆启动')

    // 检查登录状态
    const userStore = useUserStore()
    userStore.checkLogin()
  },

  onShow() {
    // 应用从后台切回前台
  },

  onHide() {
    // 应用切到后台
  }
}
</script>

<script setup>
// 全局样式
</script>

<style lang="scss">
/* 全局公共样式 */
@import './uni.scss';

page {
  background-color: #F5F5F5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-size: 28rpx;
  color: #333333;
  line-height: 1.6;
}

/* 安全区域适配 */
.safe-area-bottom {
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
