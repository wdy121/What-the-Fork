<template>
  <view class="page-shell recommend-page">
    <view class="result-hero">
      <text class="result-hero__label">综合你的状态，我猜你需要</text>
      <text class="result-hero__title">{{ appState.recommendation.headline }}</text>
      <text class="result-hero__text">{{ appState.recommendation.comfortLine }}</text>
    </view>

    <view class="block-title">
      <text>今日最佳推荐</text>
    </view>
    <RecommendationCard :item="appState.recommendation.main" featured @go="goRestaurant" />

    <view class="block-title block-title--alt">
      <text>备选方案</text>
    </view>
    <view class="alternatives">
      <RecommendationCard
        v-for="item in appState.recommendation.alternatives"
        :key="item.id"
        :item="item"
      />
    </view>

    <view class="actions">
      <button class="ghost-button" @tap="refresh">换一批</button>
      <button class="primary-button" @tap="goChat">再聊聊</button>
    </view>
  </view>
</template>

<script setup>
import RecommendationCard from '../../components/RecommendationCard.vue'
import { appState, setRecommendation } from '../../services/appState'
import { getUserLocation } from '../../services/amapService'
import { createRecommendation } from '../../services/recommendService'

function goRestaurant(item) {
  uni.showToast({
    title: `已选择 ${item.name}`,
    icon: 'none'
  })
}

async function refresh() {
  setRecommendation(await createRecommendation(appState.analysis, await getUserLocation()))
  uni.showToast({
    title: '已经重新拍板',
    icon: 'none'
  })
}

function goChat() {
  uni.switchTab({
    url: '/pages/chat/index'
  })
}
</script>

<style lang="scss" scoped>
@import '../../styles/theme.scss';

.result-hero {
  padding: 34rpx 28rpx;
  border-radius: 28rpx;
  background: linear-gradient(135deg, #fff1d7, #fffaf2);
  border: 1rpx solid $color-border;
  text-align: center;
  box-shadow: $shadow-soft;
}

.result-hero__label {
  color: $color-muted;
  font-size: 24rpx;
}

.result-hero__title {
  margin-top: 18rpx;
  display: block;
  color: $color-text;
  font-size: 40rpx;
  font-weight: 900;
}

.result-hero__text {
  margin-top: 16rpx;
  display: block;
  color: #6f4f36;
  font-size: 26rpx;
  line-height: 1.6;
}

.block-title {
  margin: 36rpx 0 18rpx;
  color: $color-text;
  font-size: 28rpx;
  font-weight: 800;
}

.block-title--alt {
  margin-top: 34rpx;
}

.alternatives {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
}

.actions {
  margin-top: 34rpx;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18rpx;
}
</style>
