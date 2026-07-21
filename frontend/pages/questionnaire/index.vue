<template>
  <view class="page-container">
    <!-- 选择量表 -->
    <view v-if="!currentScale" class="scale-select">
      <text class="page-title">心理测评</text>
      <text class="page-desc">选择要进行的测评量表</text>

      <view class="scale-card" @tap="startScale('SAS')">
        <text class="scale-icon">😰</text>
        <view class="scale-info">
          <text class="scale-name">SAS 焦虑自评量表</text>
          <text class="scale-desc">评估你最近的焦虑程度</text>
        </view>
        <text class="arrow">›</text>
      </view>

      <view class="scale-card" @tap="startScale('SDS')">
        <text class="scale-icon">😔</text>
        <view class="scale-info">
          <text class="scale-name">SDS 抑郁自评量表</text>
          <text class="scale-desc">评估你最近的抑郁程度</text>
        </view>
        <text class="arrow">›</text>
      </view>
    </view>

    <!-- 答题界面 -->
    <view v-if="currentScale && !result" class="quiz-section">
      <view class="progress-bar">
        <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
      </view>
      <text class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</text>

      <view class="question-card">
        <text class="question-text">{{ currentQuestion.text }}</text>

        <view class="options">
          <view
            v-for="opt in currentQuestion.options"
            :key="opt.value"
            class="option-item"
            :class="{ selected: answers[currentIndex] === opt.value }"
            @tap="selectOption(opt.value)"
          >
            <text class="option-value">{{ opt.value }}</text>
            <text class="option-label">{{ opt.label }}</text>
          </view>
        </view>
      </view>

      <view class="nav-btns">
        <view
          class="nav-btn prev"
          :class="{ disabled: currentIndex === 0 }"
          @tap="prevQuestion"
        >
          <text class="nav-text">上一题</text>
        </view>
        <view class="nav-btn next" @tap="nextQuestion">
          <text class="nav-text">{{ isLastQuestion ? '提交' : '下一题' }}</text>
        </view>
      </view>
    </view>

    <!-- 结果界面 -->
    <view v-if="result" class="result-section">
      <view class="result-card">
        <text class="result-icon">{{ result.icon }}</text>
        <text class="result-title">{{ result.title }}</text>
        <text class="result-score">标准分：{{ result.score }}</text>
        <text class="result-level">{{ result.level }}</text>
        <text class="result-desc">{{ result.description }}</text>
      </view>

      <view class="result-btns">
        <view class="result-btn" @tap="resetScale">
          <text class="result-btn-text">重新测评</text>
        </view>
        <view class="result-btn primary" @tap="goBack">
          <text class="result-btn-text">返回</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { post } from '../../utils/request'
import { SAS_QUESTIONS, SDS_QUESTIONS } from '../../utils/questionnaire-data'

const currentScale = ref(null)  // 'SAS' | 'SDS'
const currentIndex = ref(0)
const answers = ref([])
const result = ref(null)

const questions = computed(() => {
  if (currentScale.value === 'SAS') return SAS_QUESTIONS
  if (currentScale.value === 'SDS') return SDS_QUESTIONS
  return []
})

const currentQuestion = computed(() => questions.value[currentIndex.value] || {})
const isLastQuestion = computed(() => currentIndex.value === questions.value.length - 1)
const progressPercent = computed(() => ((currentIndex.value + 1) / questions.value.length) * 100)

function startScale(type) {
  currentScale.value = type
  currentIndex.value = 0
  answers.value = new Array(type === 'SAS' ? 20 : 20).fill(null)
  result.value = null
}

function selectOption(value) {
  answers.value[currentIndex.value] = value
}

function prevQuestion() {
  if (currentIndex.value > 0) currentIndex.value--
}

async function nextQuestion() {
  if (answers.value[currentIndex.value] === null) {
    uni.showToast({ title: '请选择一个选项', icon: 'none' })
    return
  }

  if (isLastQuestion.value) {
    await submitScale()
  } else {
    currentIndex.value++
  }
}

async function submitScale() {
  // 计算原始分
  const rawScore = answers.value.reduce((sum, v) => sum + (v || 0), 0)
  // 标准分 = 原始分 × 1.25，取整
  const standardScore = Math.round(rawScore * 1.25)

  try {
    const res = await post('/api/questionnaire', {
      scale_type: currentScale.value,
      answers: answers.value,
      raw_score: rawScore,
      standard_score: standardScore
    })

    result.value = getResult(currentScale.value, standardScore)
  } catch {
    // 即使后端保存失败，也显示本地结果
    result.value = getResult(currentScale.value, standardScore)
  }
}

function getResult(scale, score) {
  if (scale === 'SAS') {
    if (score < 50) return { score, level: '正常', icon: '😊', title: '焦虑程度正常', description: '你的焦虑程度在正常范围内，请继续保持良好的心态。' }
    if (score < 60) return { score, level: '轻度焦虑', icon: '😐', title: '轻度焦虑', description: '你存在轻度焦虑，建议适当放松，听听音乐，做些自己喜欢的事情。' }
    if (score < 70) return { score, level: '中度焦虑', icon: '😰', title: '中度焦虑', description: '你存在中度焦虑，建议与朋友倾诉或寻求专业心理咨询师的帮助。' }
    return { score, level: '重度焦虑', icon: '😱', title: '重度焦虑', description: '你存在重度焦虑，强烈建议尽快寻求专业心理咨询师或医生的帮助。' }
  } else {
    if (score < 53) return { score, level: '正常', icon: '😊', title: '抑郁程度正常', description: '你的抑郁程度在正常范围内，请继续保持积极的生活态度。' }
    if (score < 63) return { score, level: '轻度抑郁', icon: '😔', title: '轻度抑郁', description: '你存在轻度抑郁，建议多参加社交活动，保持规律作息。' }
    if (score < 73) return { score, level: '中度抑郁', icon: '😢', title: '中度抑郁', description: '你存在中度抑郁，建议与信任的人交流，必要时寻求专业帮助。' }
    return { score, level: '重度抑郁', icon: '😞', title: '重度抑郁', description: '你存在重度抑郁，强烈建议尽快寻求专业心理咨询师或医生的帮助。' }
  }
}

function resetScale() {
  startScale(currentScale.value)
}

function goBack() {
  if (result.value) {
    result.value = null
    currentScale.value = null
  } else {
    uni.navigateBack()
  }
}
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background: #F5F5F5;
  padding: 24rpx;
}

.page-title {
  font-size: 40rpx;
  font-weight: 700;
  color: #333;
  display: block;
  margin-bottom: 12rpx;
}

.page-desc {
  font-size: 26rpx;
  color: #999;
  display: block;
  margin-bottom: 32rpx;
}

.scale-card {
  display: flex;
  align-items: center;
  background: #FFF;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
}

.scale-icon {
  font-size: 48rpx;
  margin-right: 24rpx;
}

.scale-info {
  flex: 1;
}

.scale-name {
  font-size: 30rpx;
  font-weight: 600;
  color: #333;
  display: block;
}

.scale-desc {
  font-size: 24rpx;
  color: #999;
  margin-top: 8rpx;
  display: block;
}

.arrow {
  font-size: 36rpx;
  color: #CCC;
}

.progress-bar {
  height: 8rpx;
  background: #EEE;
  border-radius: 4rpx;
  margin-bottom: 12rpx;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #FF6B6B, #FF9B9B);
  border-radius: 4rpx;
  transition: width 0.3s;
}

.progress-text {
  font-size: 24rpx;
  color: #999;
  display: block;
  text-align: center;
  margin-bottom: 24rpx;
}

.question-card {
  background: #FFF;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 32rpx;
}

.question-text {
  font-size: 30rpx;
  font-weight: 500;
  color: #333;
  line-height: 1.6;
  display: block;
  margin-bottom: 32rpx;
}

.option-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: #F8F8F8;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
  border: 2rpx solid transparent;
  transition: all 0.2s;

  &.selected {
    background: #FFF5F5;
    border-color: #FF6B6B;
  }
}

.option-value {
  width: 48rpx;
  height: 48rpx;
  background: #EEE;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  color: #666;
  margin-right: 20rpx;

  .selected & {
    background: #FF6B6B;
    color: #FFF;
  }
}

.option-label {
  font-size: 28rpx;
  color: #333;
}

.nav-btns {
  display: flex;
  gap: 24rpx;
}

.nav-btn {
  flex: 1;
  height: 88rpx;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;

  &.prev {
    background: #F0F0F0;
  }

  &.next {
    background: linear-gradient(135deg, #FF6B6B, #FF9B9B);
  }

  &.disabled {
    opacity: 0.5;
  }
}

.nav-text {
  font-size: 30rpx;
  font-weight: 500;
  color: #333;

  .next & {
    color: #FFF;
  }
}

.result-card {
  background: #FFF;
  border-radius: 24rpx;
  padding: 48rpx 32rpx;
  text-align: center;
  margin-bottom: 32rpx;
}

.result-icon {
  font-size: 80rpx;
  display: block;
  margin-bottom: 16rpx;
}

.result-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 16rpx;
}

.result-score {
  font-size: 48rpx;
  font-weight: 700;
  color: #FF6B6B;
  display: block;
  margin-bottom: 8rpx;
}

.result-level {
  font-size: 28rpx;
  color: #666;
  display: block;
  margin-bottom: 24rpx;
}

.result-desc {
  font-size: 26rpx;
  color: #999;
  line-height: 1.6;
  display: block;
}

.result-btns {
  display: flex;
  gap: 24rpx;
}

.result-btn {
  flex: 1;
  height: 88rpx;
  background: #F0F0F0;
  border-radius: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;

  &.primary {
    background: linear-gradient(135deg, #FF6B6B, #FF9B9B);
  }
}

.result-btn-text {
  font-size: 30rpx;
  font-weight: 500;
  color: #333;

  .primary & {
    color: #FFF;
  }
}
</style>
