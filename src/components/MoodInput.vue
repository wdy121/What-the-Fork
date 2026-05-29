<template>
  <view class="mood-input soft-card">
    <textarea
      class="mood-input__field"
      :value="modelValue"
      :maxlength="120"
      auto-height
      placeholder="比如：加班好烦、想吃热乎的、穷了、想奖励自己..."
      placeholder-class="mood-input__placeholder"
      @input="$emit('update:modelValue', $event.detail.value)"
    />
    <view class="mood-input__actions">
      <text class="mood-input__hint">把状态说出来就行</text>
      <button class="mood-input__mic" plain>⌕</button>
    </view>
  </view>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])
</script>

<style lang="scss" scoped>
@import '../styles/theme.scss';

.mood-input {
  padding: 28rpx;
}

.mood-input__field {
  width: 100%;
  min-height: 116rpx;
  color: $color-text;
  font-size: 30rpx;
  line-height: 1.55;
}

.mood-input__placeholder {
  color: #b9a793;
}

.mood-input__actions {
  margin-top: 18rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mood-input__hint {
  color: $color-muted;
  font-size: 24rpx;
}

.mood-input__mic {
  width: 60rpx;
  height: 60rpx;
  line-height: 56rpx;
  padding: 0;
  border: 1rpx solid $color-border;
  border-radius: 999rpx;
  color: $color-text;
  font-size: 30rpx;
  background: #fff8ed;
}
</style>
