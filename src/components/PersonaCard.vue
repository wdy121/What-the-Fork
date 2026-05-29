<template>
  <view class="persona-card">
    <view class="persona-card__avatar">
      <view class="persona-card__face">吃</view>
    </view>
    <view class="persona-card__content">
      <text class="persona-card__name">{{ persona.name }}</text>
      <text class="persona-card__desc">{{ persona.description }}</text>
      <view class="persona-card__tags">
        <text v-for="tag in persona.tags" :key="tag" class="persona-card__tag">{{ tag }}</text>
      </view>
      <text class="persona-card__note">美食是你的情绪解药</text>
    </view>
  </view>
</template>

<script setup>
defineProps({
  persona: {
    type: Object,
    required: true
  }
})
</script>

<style lang="scss" scoped>
@import '../styles/theme.scss';

.persona-card {
  padding: 28rpx;
  border-radius: 28rpx;
  background: linear-gradient(135deg, #fff1d8 0%, #fffaf1 100%);
  border: 1rpx solid $color-border;
  box-shadow: $shadow-soft;
  display: flex;
  gap: 24rpx;
}

.persona-card__avatar {
  width: 156rpx;
  height: 156rpx;
  border-radius: 40rpx;
  background: #e7b076;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 156rpx;
}

.persona-card__face {
  width: 108rpx;
  height: 108rpx;
  border-radius: 50%;
  background: #fff7e8;
  border: 6rpx solid #8c5736;
  color: #8c5736;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  font-weight: 900;
}

.persona-card__content {
  min-width: 0;
  flex: 1;
}

.persona-card__name {
  display: block;
  color: $color-text;
  font-size: 34rpx;
  font-weight: 900;
}

.persona-card__desc {
  margin-top: 14rpx;
  display: block;
  color: #66472f;
  font-size: 25rpx;
  line-height: 1.65;
}

.persona-card__tags {
  margin-top: 18rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 12rpx;
}

.persona-card__tag {
  padding: 10rpx 16rpx;
  border-radius: 999rpx;
  background: rgba(255, 253, 248, 0.72);
  color: #8d562c;
  font-size: 22rpx;
}

.persona-card__note {
  margin-top: 22rpx;
  display: block;
  text-align: center;
  color: $color-text;
  font-size: 24rpx;
  font-weight: 700;
}
</style>
