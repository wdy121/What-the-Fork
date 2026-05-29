<template>
  <view class="page-shell chat-page">
    <scroll-view class="chat-list" scroll-y :scroll-into-view="lastMessageId">
      <view class="chat-intro soft-card">
        <text class="chat-intro__title">先抱抱今天的你</text>
        <text class="chat-intro__text">{{ appState.analysis.empathyLine }}</text>
      </view>

      <ChatBubble
        v-for="message in appState.messages"
        :id="message.id"
        :key="message.id"
        :message="message"
      />

      <view class="decision-card soft-card">
        <text class="decision-card__title">我先问 3 个问题，帮你收敛到答案</text>
        <view v-for="question in questions" :key="question.title" class="question">
          <text class="question__title">{{ question.title }}</text>
          <view class="question__options">
            <text v-for="option in question.options" :key="option" class="question__option">{{ option }}</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <view class="chat-input">
      <input
        v-model="draft"
        class="chat-input__field"
        confirm-type="send"
        placeholder="随时和我聊聊你的感受吧..."
        @confirm="send"
      />
      <button class="chat-input__send" @tap="send">➤</button>
    </view>

    <button class="primary-button chat-page__recommend" @tap="goRecommend">直接给我答案</button>
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import ChatBubble from '../../components/ChatBubble.vue'
import { appState, setAnalysis, setPersona, setRecommendation } from '../../services/appState'
import { analyzeUserMood, createInitialMessages, createPersona, sendChatMessage } from '../../services/aiService'
import { getUserLocation } from '../../services/amapService'
import { createRecommendation } from '../../services/recommendService'

const draft = ref('')

const questions = [
  { title: '1. 现在想吃什么类型的？', options: ['热乎的', '重口味', '清淡点', '随便'] },
  { title: '2. 预算大概是多少？', options: ['20元以内', '20-40元', '40元以上', '无所谓'] },
  { title: '3. 你现在方便出门吗？', options: ['不想动', '楼下就行', '愿意走近点'] }
]

const lastMessageId = computed(() => {
  const last = appState.messages[appState.messages.length - 1]
  return last ? last.id : ''
})

onMounted(async () => {
  if (!appState.messages.length) {
    appState.messages = await createInitialMessages(appState.moodText, appState.analysis)
  }
})

async function send() {
  const text = draft.value.trim()
  if (!text) return

  draft.value = ''
  const analysis = await analyzeUserMood(`${appState.moodText} ${text}`)
  appState.messages = await sendChatMessage(appState.messages, text, analysis)

  setAnalysis(analysis)
  setPersona(await createPersona(analysis))
  setRecommendation(await createRecommendation(analysis, await getUserLocation()))
}

function goRecommend() {
  uni.switchTab({
    url: '/pages/recommend/index'
  })
}
</script>

<style lang="scss" scoped>
@import '../../styles/theme.scss';

.chat-page {
  padding-bottom: 238rpx;
}

.chat-list {
  height: calc(100vh - 250rpx);
}

.chat-intro {
  margin-bottom: 32rpx;
  padding: 26rpx;
  background: rgba(255, 244, 223, 0.82);
}

.chat-intro__title {
  display: block;
  color: $color-text;
  font-size: 28rpx;
  font-weight: 800;
}

.chat-intro__text {
  margin-top: 10rpx;
  display: block;
  color: #6f5742;
  font-size: 25rpx;
  line-height: 1.55;
}

.decision-card {
  margin-top: 18rpx;
  padding: 26rpx;
}

.decision-card__title {
  color: $color-text;
  font-size: 27rpx;
  font-weight: 800;
}

.question {
  margin-top: 24rpx;
}

.question__title {
  display: block;
  color: #4f3827;
  font-size: 25rpx;
  font-weight: 700;
}

.question__options {
  margin-top: 14rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 14rpx;
}

.question__option {
  padding: 10rpx 16rpx;
  border-radius: 999rpx;
  border: 1rpx solid $color-border;
  color: #6a5140;
  font-size: 22rpx;
}

.chat-input {
  position: fixed;
  left: 32rpx;
  right: 32rpx;
  bottom: 142rpx;
  height: 82rpx;
  padding: 0 10rpx 0 28rpx;
  border-radius: 999rpx;
  background: rgba(255, 253, 248, 0.96);
  border: 1rpx solid $color-border;
  display: flex;
  align-items: center;
  box-shadow: $shadow-soft;
}

.chat-input__field {
  flex: 1;
  color: $color-text;
  font-size: 26rpx;
}

.chat-input__send {
  width: 62rpx;
  height: 62rpx;
  line-height: 62rpx;
  padding: 0;
  border-radius: 50%;
  background: #f2b66f;
  color: $color-text;
  font-size: 28rpx;
}

.chat-page__recommend {
  position: fixed;
  left: 32rpx;
  right: 32rpx;
  bottom: 42rpx;
  border: 0;
}
</style>
