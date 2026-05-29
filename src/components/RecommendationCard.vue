<template>
  <view :class="['recommend-card', featured ? 'recommend-card--featured' : '']">
    <image class="recommend-card__image" :src="item.image" mode="aspectFill" />
    <view class="recommend-card__body">
      <view class="recommend-card__top">
        <text class="recommend-card__name">{{ item.name }}</text>
        <text v-if="!featured" class="recommend-card__arrow">›</text>
      </view>
      <text class="recommend-card__category">{{ item.category }} · {{ item.tags.slice(0, 2).join(' / ') }}</text>
      <text class="recommend-card__reason">{{ featured ? item.emotionReason : item.reason }}</text>
      <view class="recommend-card__meta">
        <text>{{ item.distance }}</text>
        <text>{{ item.eta }}</text>
        <text>人均 ¥{{ item.perCapita }}</text>
        <text>★ {{ item.rating }}</text>
      </view>
      <button v-if="featured" class="recommend-card__button" @tap="$emit('go', item)">去这里</button>
    </view>
  </view>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  },
  featured: {
    type: Boolean,
    default: false
  }
})

defineEmits(['go'])
</script>

<style lang="scss" scoped>
@import '../styles/theme.scss';

.recommend-card {
  padding: 18rpx;
  border-radius: 24rpx;
  background: rgba(255, 253, 248, 0.92);
  border: 1rpx solid $color-border;
  display: flex;
  gap: 18rpx;
  box-shadow: 0 12rpx 32rpx rgba(92, 54, 26, 0.07);
}

.recommend-card--featured {
  padding: 20rpx;
  background: linear-gradient(135deg, #fff7e8 0%, #fffdf8 100%);
}

.recommend-card__image {
  width: 168rpx;
  height: 150rpx;
  border-radius: 18rpx;
  flex: 0 0 168rpx;
  background: #f6dfbd;
}

.recommend-card--featured .recommend-card__image {
  width: 210rpx;
  height: 190rpx;
}

.recommend-card__body {
  min-width: 0;
  flex: 1;
}

.recommend-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16rpx;
}

.recommend-card__name {
  font-size: 31rpx;
  font-weight: 800;
  color: $color-text;
}

.recommend-card__arrow {
  color: $color-text;
  font-size: 44rpx;
  line-height: 1;
}

.recommend-card__category {
  margin-top: 8rpx;
  display: block;
  color: $color-primary;
  font-size: 23rpx;
  font-weight: 700;
}

.recommend-card__reason {
  margin-top: 12rpx;
  display: block;
  color: #6b4b33;
  font-size: 25rpx;
  line-height: 1.55;
}

.recommend-card__meta {
  margin-top: 12rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
  color: $color-muted;
  font-size: 22rpx;
}

.recommend-card__button {
  margin: 18rpx 0 0 auto;
  width: 160rpx;
  height: 60rpx;
  line-height: 60rpx;
  border-radius: 999rpx;
  background: #f2b66f;
  color: $color-text;
  font-size: 25rpx;
  font-weight: 700;
}
</style>
