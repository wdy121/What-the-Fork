# 吃啥啊 MVP

一个懂用户情绪状态的 AI 饭点决策助手。当前版本聚焦完整核心链路：

用户表达状态 -> AI 情绪理解 -> 只给 1 个主推荐和 2 个备选 -> 生成饭点人格分享卡。

## 技术栈

- 前端：UniApp + Vue3 + Composition API
- 小程序目标：微信小程序
- 后端：Node.js + Express
- AI：当前为 mock，保留 prompt、消息、情绪分析结构
- 地图：当前为 mock，保留高德定位、POI、距离计算替换边界

## 目录结构

```text
src/
  components/          通用组件
  mock/                前端 mock 数据
  pages/
    home/              首页
    chat/              AI 聊天页
    recommend/         推荐结果页
    profile/           饭点人格页
  services/            前端服务层，后续切真实 API
  static/food/         MVP 食物图
  styles/              全局主题样式
server/
  src/
    routes/            API 路由
    services/          AI / 高德 / 推荐 mock 服务
```

## 运行

```bash
npm install
npm run dev:mp-weixin
```

后端 mock API：

```bash
cd server
npm install
npm run dev
```

默认服务地址：`http://localhost:8787`

## API 边界

- `POST /api/ai/analyze`：情绪分析
- `POST /api/ai/chat`：聊天回复，已预留流式返回字段
- `POST /api/ai/persona`：饭点人格
- `POST /api/amap/nearby-restaurants`：附近餐厅 POI
- `POST /api/amap/distance`：距离计算
- `POST /api/recommend`：整合情绪、POI、推荐和人格

## 后续替换点

- OpenAI 接入：替换 `server/src/services/mockAi.js`
- 高德接入：替换 `server/src/services/mockAmap.js`
- 推荐策略：扩展 `server/src/services/mockRecommend.js`
- 前端请求后端：将 `src/services/*Service.js` 从本地 mock 改为 `uni.request`
