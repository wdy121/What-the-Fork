<template>
  <view class="quick-tags">
    <view
      v-for="tag in tags"
      :key="tag"
      class="quick-tags__item"
      @tap="$emit('select', tag)"
    >
      {{ tag }}
    </view>
  </view>
</template>

<script setup>
defineProps({
  tags: {
    type: Array,
    default: () => []
  }
})

defineEmits(['select'])
</script>

<style lang="scss" scoped>
@import '../styles/theme.scss';

.quick-tags {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20rpx;
}

.quick-tags__item {
  min-height: 72rpx;
  padding: 0 18rpx;
  border-radius: 20rpx;
  background: rgba(255, 253, 248, 0.78);
  border: 1rpx solid #f4e5cf;
  display: flex;
  align-items: center;
  justify-content: center;
  color: $color-text;
  font-size: 25rpx;
  box-sizing: border-box;
}
</style>
