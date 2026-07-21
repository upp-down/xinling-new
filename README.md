# 心聆 (XinLing) - 情绪感知音乐伴侣

> 基于 AI 的情绪感知音乐推荐与陪伴应用

## 项目简介

心聆是一款结合情绪感知与音乐推荐的移动应用，通过 AI 聊天助手"聆聆"为用户提供情绪陪伴和个性化音乐推荐。

## 核心功能

- 🎵 **情绪音乐推荐** - 根据用户当前情绪推荐合适的音乐
- 💬 **AI 情绪陪伴** - 智能聊天助手"聆聆"提供情绪支持
- 📅 **心情日历** - 记录和追踪每日情绪变化
- 📊 **情绪统计** - 可视化情绪趋势和分布
- 🎧 **音乐播放** - 在线播放网易云音乐

## 技术栈

### 后端
- Python 3.10+
- Flask
- SQLite
- DeepSeek API (AI 聊天)

### 前端
- UniApp (Vue 3)
- 支持 Android / H5 / 微信小程序

### 音乐服务
- 网易云音乐 API 代理 (cloud-API)

## 项目结构

```
xinglin-new/
├── backend/              # 后端服务
│   ├── app.py           # Flask 应用入口
│   ├── config.py        # 配置管理
│   ├── database.py      # 数据库操作
│   ├── routes/          # API 路由
│   ├── chat_tools/      # AI 聊天工具
│   └── config/          # 配置文件
├── frontend/            # 前端应用
│   ├── src/
│   │   ├── pages/       # 页面组件
│   │   ├── components/  # 公共组件
│   │   ├── utils/       # 工具函数
│   │   └── static/      # 静态资源
│   └── package.json
├── docs/                # 项目文档
└── README.md
```

## 快速开始

### 1. 克隆项目
```bash
git clone https://github.com/upp-down/xinling-new.git
cd xinling-new
```

### 2. 后端设置
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt

# 配置环境变量
copy .env.example .env
# 编辑 .env 文件，填入你的 DEEPSEEK_API_KEY

python app.py
```

### 3. 前端设置
```bash
cd frontend
npm install
npm run dev:h5
```

## 环境变量说明

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| DEEPSEEK_API_KEY | DeepSeek API 密钥 | 必填 |
| DEEPSEEK_BASE_URL | DeepSeek API 地址 | https://api.deepseek.com/v1 |
| DEEPSEEK_MODEL | AI 模型名称 | deepseek-chat |
| MUSIC_API_BASE_URL | 音乐 API 地址 | http://127.0.0.1:3000 |
| DATABASE_PATH | 数据库文件路径 | ./xinling.sqlite3 |

## 开发规范

- 密钥使用环境变量管理，禁止硬编码
- 遵循 PEP 8 (Python) 和 ESLint (JavaScript) 规范
- 提交信息使用中文，格式：`类型: 描述`

## 许可证

本项目仅供学习交流使用。
