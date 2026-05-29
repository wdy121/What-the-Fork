<template>
  <view :class="['chat-row', isUser ? 'chat-row--user' : 'chat-row--ai']">
    <view v-if="!isUser" class="avatar avatar--ai">饭</view>
    <view class="bubble">{{ message.content }}</view>
    <view v-if="isUser" class="avatar avatar--user">我</view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  message: {
    type: Object,
    required: true
  }
})

const isUser = computed(() => props.message.role === 'user')
</script>

<style lang="scss" scoped>
@import '../styles/theme.scss';

.chat-row {
  display: flex;
  align-items: flex-start;
  gap: 16rpx;
  margin-bottom: 28rpx;
}

.chat-row--user {
  justify-content: flex-end;
}

.avatar {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 56rpx;
  font-size: 22rpx;
  font-weight: 700;
}

.avatar--ai {
  background: #ffe2ae;
  color: #9f5528;
}

.avatar--user {
  background: #8f9d8f;
  color: #fff;
}

.bubble {
  max-width: 500rpx;
  padding: 22rpx 26rpx;
  border-radius: 24rpx;
  font-size: 27rpx;
  line-height: 1.65;
  color: $color-text;
  background: #fffdf8;
  border: 1rpx solid $color-border;
  box-shadow: 0 10rpx 26rpx rgba(92, 54, 26, 0.06);
}

.chat-row--user .bubble {
  background: #ffe3af;
  border-color: #f7cb82;
}
</style>
