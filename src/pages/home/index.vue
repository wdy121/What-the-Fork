<template>
  <view class="page-shell home-page">
    <view class="brand">
      <view class="brand__mascot">吃</view>
      <view>
        <text class="brand__name">吃啥啊</text>
        <text class="brand__desc">懂你状态，替你做决定</text>
      </view>
    </view>

    <view class="hero">
      <text class="hero__title">今天是不是又不知道吃什么了？</text>
      <text class="hero__subtitle">别纠结了，告诉我你的状态吧。</text>
    </view>

    <MoodInput v-model="moodText" />

    <view class="try-row">
      <text class="try-row__title">试试这样说</text>
      <text class="try-row__refresh" @tap="rotateTags">换一换</text>
    </view>

    <QuickTags :tags="visibleTags" @select="selectTag" />

    <button class="primary-button home-page__submit" @tap="startDecision">让饭搭子帮我决定</button>
  </view>
</template>

<script setup>
import { computed, ref } from 'vue'
import MoodInput from '../../components/MoodInput.vue'
import QuickTags from '../../components/QuickTags.vue'
import { quickReplies } from '../../mock/ai'
import { setAnalysis, setMoodText, setPersona, setRecommendation } from '../../services/appState'
import { analyzeUserMood, createPersona } from '../../services/aiService'
import { getUserLocation } from '../../services/amapService'
import { createRecommendation } from '../../services/recommendService'

const moodText = ref('')
const page = ref(0)

const visibleTags = computed(() => {
  const start = (page.value * 4) % quickReplies.length
  return [...quickReplies, ...quickReplies].slice(start, start + 4)
})

function rotateTags() {
  page.value += 1
}

function selectTag(tag) {
  moodText.value = tag
}

async function startDecision() {
  const text = moodText.value || '今天不知道吃什么，有点累'
  setMoodText(text)

  const analysis = await analyzeUserMood(text)
  const location = await getUserLocation()
  const recommendation = await createRecommendation(analysis, location)
  const persona = await createPersona(analysis)

  setAnalysis(analysis)
  setRecommendation(recommendation)
  setPersona(persona)

  uni.switchTab({
    url: '/pages/chat/index'
  })
}
</script>

<style lang="scss" scoped>
@import '../../styles/theme.scss';

.brand {
  display: flex;
  align-items: center;
  gap: 18rpx;
}

.brand__mascot {
  width: 76rpx;
  height: 76rpx;
  border-radius: 24rpx;
  background: #ffe0ad;
  border: 4rpx solid #7b4a2d;
  color: #7b4a2d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: 900;
}

.brand__name {
  display: block;
  font-size: 38rpx;
  font-weight: 900;
  color: $color-text;
}

.brand__desc {
  margin-top: 4rpx;
  display: block;
  color: $color-muted;
  font-size: 23rpx;
}

.hero {
  margin: 80rpx 0 48rpx;
}

.hero__title {
  display: block;
  width: 560rpx;
  max-width: 100%;
  color: $color-text;
  font-size: 52rpx;
  font-weight: 900;
  line-height: 1.22;
}

.hero__subtitle {
  margin-top: 22rpx;
  display: block;
  color: #6f5742;
  font-size: 28rpx;
}

.try-row {
  margin: 40rpx 4rpx 22rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.try-row__title {
  color: $color-text;
  font-size: 26rpx;
  font-weight: 700;
}

.try-row__refresh {
  color: $color-muted;
  font-size: 24rpx;
}

.home-page__submit {
  margin-top: 42rpx;
  width: 100%;
  border: 0;
}
</style>
