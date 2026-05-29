<template>
  <view class="page-shell profile-page">
    <view class="profile-head">
      <text class="profile-head__title">我的饭点人格</text>
      <text class="profile-head__text">根据你最近的聊天和选择，生成你的专属饭点人格。</text>
    </view>

    <PersonaCard :persona="appState.persona" />

    <view class="keyword-section">
      <text class="section-title">你的饮食关键词</text>
      <view class="keywords">
        <text v-for="keyword in appState.persona.keywords" :key="keyword" class="keyword">{{ keyword }}</text>
      </view>
    </view>

    <view class="share-card">
      <view>
        <text class="share-card__line">我是「{{ appState.persona.name }}」</text>
        <text class="share-card__sub">{{ appState.persona.shareLine }}</text>
      </view>
      <view class="share-card__brand">
        <view class="share-card__mark">吃</view>
        <text>吃啥啊</text>
      </view>
    </view>

    <text class="save-hint">长按保存图片</text>
  </view>
</template>

<script setup>
import PersonaCard from '../../components/PersonaCard.vue'
import { appState } from '../../services/appState'
</script>

<style lang="scss" scoped>
@import '../../styles/theme.scss';

.profile-head {
  margin-bottom: 28rpx;
}

.profile-head__title {
  display: block;
  color: $color-text;
  font-size: 42rpx;
  font-weight: 900;
}

.profile-head__text {
  margin-top: 14rpx;
  display: block;
  color: #6f5742;
  font-size: 26rpx;
  line-height: 1.6;
}

.keyword-section {
  margin-top: 42rpx;
}

.keywords {
  margin-top: 18rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.keyword {
  padding: 14rpx 22rpx;
  border-radius: 999rpx;
  background: #fff3df;
  border: 1rpx solid $color-border;
  color: #73462a;
  font-size: 24rpx;
}

.share-card {
  margin-top: 44rpx;
  padding: 30rpx;
  border-radius: 26rpx;
  background: #fff0d3;
  border: 1rpx solid #ebcca2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22rpx;
}

.share-card__line {
  display: block;
  color: $color-primary;
  font-size: 29rpx;
  font-weight: 900;
}

.share-card__sub {
  margin-top: 12rpx;
  display: block;
  color: $color-text;
  font-size: 24rpx;
  line-height: 1.55;
}

.share-card__brand {
  flex: 0 0 128rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rpx;
  color: $color-text;
  font-size: 22rpx;
  font-weight: 800;
}

.share-card__mark {
  width: 78rpx;
  height: 78rpx;
  border-radius: 24rpx;
  background: #fff9ed;
  border: 4rpx solid #7b4a2d;
  color: #7b4a2d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 31rpx;
}

.save-hint {
  margin-top: 24rpx;
  display: block;
  text-align: center;
  color: $color-muted;
  font-size: 24rpx;
}
</style>
