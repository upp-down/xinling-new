# 心聆 API 接口文档

> 版本：1.0.0
> 更新日期：2026-07-21
> 基础路径：`http://127.0.0.1:5000/api`

---

## 目录

- [通用说明](#通用说明)
- [1. 认证模块](#1-认证模块)
- [2. 用户模块](#2-用户模块)
- [3. 情绪模块](#3-情绪模块)
- [4. 音乐模块](#4-音乐模块)
- [5. AI 聊天模块](#5-ai-聊天模块)
- [6. 收藏模块](#6-收藏模块)
- [7. 心理测评模块](#7-心理测评模块)

---

## 通用说明

### 请求格式

- Content-Type: `application/json`
- 字符编码: `UTF-8`

### 认证方式

需要登录的接口使用 JWT Token 认证：

```
Authorization: Bearer <token>
```

### 通用响应格式

**成功响应：**
```json
{
  "message": "操作成功",
  "data_key": "value"
}
```

**错误响应：**
```json
{
  "error": "错误信息"
}
```

### HTTP 状态码

| 状态码 | 含义 |
|--------|------|
| 200 | 成功 |
| 201 | 创建成功 |
| 400 | 请求参数错误 |
| 401 | 未登录或 Token 过期 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

---

## 1. 认证模块

### 1.1 发送验证码

发送模拟验证码（开发模式固定返回 123456）。

**请求：**
```
POST /api/auth/send-code
```

**请求体：**
```json
{
  "phone": "13800138000"
}
```

**响应：**
```json
{
  "message": "验证码已发送（开发模式：123456）"
}
```

---

### 1.2 用户注册

**请求：**
```
POST /api/auth/register
```

**请求体：**
```json
{
  "phone": "13800138000",
  "code": "123456",
  "nickname": "心聆用户"
}
```

**响应：**
```json
{
  "message": "注册成功",
  "user_id": "user_1234567890_abc123",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**错误情况：**
- 手机号已注册：`400 {"error": "该手机号已注册"}`
- 验证码错误：`400 {"error": "验证码错误"}`

---

### 1.3 密码登录

**请求：**
```
POST /api/auth/login
```

**请求体：**
```json
{
  "phone": "13800138000",
  "password": "123456"
}
```

**响应：**
```json
{
  "message": "登录成功",
  "user_id": "user_1234567890_abc123",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 1.4 验证码登录

**请求：**
```
POST /api/auth/login-by-code
```

**请求体：**
```json
{
  "phone": "13800138000",
  "code": "123456"
}
```

**响应：**
```json
{
  "message": "登录成功",
  "user_id": "user_1234567890_abc123",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 2. 用户模块

### 2.1 获取用户信息

**请求：**
```
GET /api/auth/profile
```

**Headers：**
```
Authorization: Bearer <token>
```

**响应：**
```json
{
  "user": {
    "user_id": "user_1234567890_abc123",
    "phone": "138****8000",
    "nickname": "心聆用户",
    "avatar_url": "",
    "gender": "",
    "created_at": "2026-07-21T18:00:00"
  }
}
```

---

### 2.2 更新用户信息

**请求：**
```
PUT /api/auth/profile
```

**Headers：**
```
Authorization: Bearer <token>
```

**请求体：**
```json
{
  "nickname": "新昵称",
  "avatar_url": "https://example.com/avatar.jpg",
  "gender": "male"
}
```

**响应：**
```json
{
  "message": "更新成功",
  "user": {
    "user_id": "user_1234567890_abc123",
    "phone": "138****8000",
    "nickname": "新昵称",
    "avatar_url": "https://example.com/avatar.jpg",
    "gender": "male",
    "created_at": "2026-07-21T18:00:00"
  }
}
```

**gender 可选值：** `"male"` | `"female"` | `""`

---

## 3. 情绪模块

### 3.1 记录情绪

**请求：**
```
POST /api/mood
```

**Headers：**
```
Authorization: Bearer <token>
```

**请求体：**
```json
{
  "emotion_type": "happy",
  "note": "今天天气不错，心情很好"
}
```

**emotion_type 可选值：**
| 值 | 含义 |
|------|------|
| `happy` | 开心 |
| `calm` | 平静 |
| `sad` | 难过 |
| `anxious` | 焦虑 |
| `angry` | 生气 |

**响应：**
```json
{
  "message": "记录成功",
  "mood": {
    "id": 1,
    "user_id": "user_1234567890_abc123",
    "emotion_type": "happy",
    "note": "今天天气不错，心情很好",
    "created_at": "2026-07-21T18:00:00"
  }
}
```

---

### 3.2 获取今日情绪

**请求：**
```
GET /api/mood/today
```

**Headers：**
```
Authorization: Bearer <token>
```

**响应（有记录）：**
```json
{
  "mood": {
    "id": 1,
    "emotion_type": "happy",
    "note": "今天天气不错",
    "created_at": "2026-07-21T18:00:00"
  }
}
```

**响应（无记录）：**
```json
{
  "mood": null
}
```

---

### 3.3 获取情绪列表

**请求：**
```
GET /api/mood?page=1&page_size=20
```

**Headers：**
```
Authorization: Bearer <token>
```

**查询参数：**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `page` | int | 否 | 页码，默认 1 |
| `page_size` | int | 否 | 每页数量，默认 20 |

**响应：**
```json
{
  "moods": [
    {
      "id": 3,
      "emotion_type": "calm",
      "note": "看书很放松",
      "created_at": "2026-07-21T16:00:00"
    },
    {
      "id": 2,
      "emotion_type": "happy",
      "note": "",
      "created_at": "2026-07-21T10:00:00"
    }
  ],
  "total": 3,
  "page": 1,
  "page_size": 20
}
```

---

### 3.4 获取情绪统计

**请求：**
```
GET /api/mood/stats?days=7
```

**Headers：**
```
Authorization: Bearer <token>
```

**查询参数：**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `days` | int | 否 | 统计天数，默认 30 |

**响应：**
```json
{
  "stats": {
    "happy": 5,
    "calm": 3,
    "sad": 1,
    "anxious": 0,
    "angry": 0
  }
}
```

---

### 3.5 删除情绪记录

**请求：**
```
DELETE /api/mood/:id
```

**Headers：**
```
Authorization: Bearer <token>
```

**响应：**
```json
{
  "message": "删除成功"
}
```

---

## 4. 音乐模块

### 4.1 获取推荐音乐

**请求：**
```
GET /api/music/recommend?limit=10
```

**查询参数：**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `limit` | int | 否 | 数量，默认 10 |

**响应：**
```json
{
  "songs": [
    {
      "song_id": "123456",
      "song_name": "晴天",
      "artist": "周杰伦",
      "album": "叶惠美",
      "cover_url": "https://...",
      "duration": 269000
    }
  ]
}
```

---

### 4.2 搜索音乐

**请求：**
```
GET /api/music/search?keywords=周杰伦&page=1&limit=20
```

**查询参数：**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `keywords` | string | 是 | 搜索关键词 |
| `page` | int | 否 | 页码，默认 1 |
| `limit` | int | 否 | 每页数量，默认 20 |

**响应：**
```json
{
  "songs": [
    {
      "song_id": "123456",
      "song_name": "晴天",
      "artist": "周杰伦",
      "album": "叶惠美",
      "cover_url": "https://...",
      "duration": 269000
    }
  ],
  "total": 100,
  "page": 1,
  "limit": 20
}
```

---

### 4.3 获取播放链接

**请求：**
```
GET /api/music/url?id=123456
```

**查询参数：**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | string | 是 | 歌曲 ID |

**响应：**
```json
{
  "url": "https://m8.music.126.net/...",
  "br": 320000
}
```

---

### 4.4 根据情绪推荐

**请求：**
```
GET /api/music/emotion/:emotion_type?limit=5
```

**路径参数：**
| 参数 | 类型 | 说明 |
|------|------|------|
| `emotion_type` | string | 情绪类型 |

**响应：**
```json
{
  "songs": [
    {
      "song_id": "123456",
      "song_name": "稻香",
      "artist": "周杰伦",
      "album": "魔杰座",
      "cover_url": "https://...",
      "duration": 223000
    }
  ]
}
```

---

### 4.5 记录播放历史

**请求：**
```
POST /api/music/recent
```

**Headers：**
```
Authorization: Bearer <token>
```

**请求体：**
```json
{
  "song_id": "123456",
  "song_name": "晴天",
  "artist": "周杰伦",
  "album": "叶惠美",
  "cover_url": "https://...",
  "duration": 269000
}
```

**响应：**
```json
{
  "message": "记录成功"
}
```

---

### 4.6 获取播放历史

**请求：**
```
GET /api/music/recent?limit=50
```

**Headers：**
```
Authorization: Bearer <token>
```

**响应：**
```json
{
  "songs": [
    {
      "song_id": "123456",
      "song_name": "晴天",
      "artist": "周杰伦",
      "cover_url": "https://...",
      "played_at": "2026-07-21T18:00:00"
    }
  ]
}
```

---

## 5. AI 聊天模块

### 5.1 发送消息

**请求：**
```
POST /api/chat
```

**Headers：**
```
Authorization: Bearer <token>
```

**请求体：**
```json
{
  "message": "我今天心情不太好"
}
```

**响应：**
```json
{
  "reply": "听到你这么说，我很关心你。能告诉我发生了什么吗？",
  "emotion": "sad"
}
```

---

### 5.2 获取聊天历史

**请求：**
```
GET /api/chat/history?limit=50
```

**Headers：**
```
Authorization: Bearer <token>
```

**查询参数：**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `limit` | int | 否 | 数量，默认 50 |

**响应：**
```json
{
  "history": [
    {
      "role": "user",
      "content": "我今天心情不太好",
      "timestamp": 1690000000000
    },
    {
      "role": "assistant",
      "content": "听到你这么说，我很关心你...",
      "timestamp": 1690000001000
    }
  ]
}
```

---

### 5.3 清除聊天记录

**请求：**
```
POST /api/chat/clear
```

**Headers：**
```
Authorization: Bearer <token>
```

**响应：**
```json
{
  "message": "聊天记录已清除"
}
```

---

## 6. 收藏模块

### 6.1 收藏歌曲

**请求：**
```
POST /api/favorites
```

**Headers：**
```
Authorization: Bearer <token>
```

**请求体：**
```json
{
  "song_id": "123456",
  "song_name": "晴天",
  "artist": "周杰伦",
  "album": "叶惠美",
  "cover_url": "https://...",
  "duration": 269000
}
```

**响应：**
```json
{
  "message": "收藏成功",
  "favorite": {
    "id": 1,
    "song_id": "123456",
    "song_name": "晴天",
    "artist": "周杰伦",
    "album": "叶惠美",
    "cover_url": "https://...",
    "duration": 269000,
    "created_at": "2026-07-21T18:00:00"
  }
}
```

---

### 6.2 获取收藏列表

**请求：**
```
GET /api/favorites?page=1&page_size=50
```

**Headers：**
```
Authorization: Bearer <token>
```

**响应：**
```json
{
  "favorites": [
    {
      "id": 1,
      "song_id": "123456",
      "song_name": "晴天",
      "artist": "周杰伦",
      "album": "叶惠美",
      "cover_url": "https://...",
      "duration": 269000,
      "created_at": "2026-07-21T18:00:00"
    }
  ],
  "total": 1,
  "page": 1,
  "page_size": 50
}
```

---

### 6.3 取消收藏

**请求：**
```
DELETE /api/favorites/:song_id
```

**Headers：**
```
Authorization: Bearer <token>
```

**响应：**
```json
{
  "message": "取消收藏成功"
}
```

---

### 6.4 检查是否已收藏

**请求：**
```
GET /api/favorites/check/:song_id
```

**Headers：**
```
Authorization: Bearer <token>
```

**响应：**
```json
{
  "is_favorited": true
}
```

---

## 7. 心理测评模块

### 7.1 提交测评结果

**请求：**
```
POST /api/questionnaire
```

**Headers：**
```
Authorization: Bearer <token>
```

**请求体：**
```json
{
  "scale_type": "SAS",
  "answers": [1, 2, 3, 2, 1, 2, 3, 2, 1, 2, 3, 2, 1, 2, 3, 2, 1, 2, 3, 2],
  "raw_score": 40,
  "standard_score": 50
}
```

**scale_type 可选值：**
| 值 | 含义 |
|------|------|
| `SAS` | 焦虑自评量表 |
| `SDS` | 抑郁自评量表 |

**响应：**
```json
{
  "message": "提交成功",
  "result": {
    "id": 1,
    "scale_type": "SAS",
    "raw_score": 40,
    "standard_score": 50,
    "level": "正常",
    "created_at": "2026-07-21T18:00:00"
  }
}
```

---

### 7.2 获取测评历史

**请求：**
```
GET /api/questionnaire/history?scale_type=SAS&limit=10
```

**Headers：**
```
Authorization: Bearer <token>
```

**查询参数：**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `scale_type` | string | 否 | 量表类型，不传返回全部 |
| `limit` | int | 否 | 数量，默认 10 |

**响应：**
```json
{
  "records": [
    {
      "id": 1,
      "scale_type": "SAS",
      "standard_score": 50,
      "level": "正常",
      "created_at": "2026-07-21T18:00:00"
    }
  ]
}
```

---

## 附录

### A. 情绪类型枚举

| 值 | 中文 | Emoji |
|------|------|-------|
| `happy` | 开心 | 😊 |
| `calm` | 平静 | 😌 |
| `sad` | 难过 | 😢 |
| `anxious` | 焦虑 | 😰 |
| `angry` | 生气 | 😠 |

### B. 测评等级标准

**SAS 焦虑自评量表：**

| 标准分 | 等级 |
|--------|------|
| < 50 | 正常 |
| 50-59 | 轻度焦虑 |
| 60-69 | 中度焦虑 |
| ≥ 70 | 重度焦虑 |

**SDS 抑郁自评量表：**

| 标准分 | 等级 |
|--------|------|
| < 53 | 正常 |
| 53-62 | 轻度抑郁 |
| 63-72 | 中度抑郁 |
| ≥ 73 | 重度抑郁 |

### C. 错误码对照表

| HTTP 状态码 | 说明 |
|-------------|------|
| 400 | 请求参数错误 |
| 401 | 未登录或 Token 过期 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |
