# Summer40 AI — API 接口设计文档

> **项目名称**：Summer40 AI — AI暑假成长助手
> **技术栈**：Next.js 14 API Routes + Server Actions + Supabase SDK
> **基础路径**：`/api/v1`

---

## 1. 整体设计规范

### 1.1 通用约定

| 项目 | 规范 |
|------|------|
| 请求格式 | 统一 JSON Body |
| 响应格式 | 统一 `{ code, data, message }` |
| 认证方式 | Bearer Token (JWT from Supabase Auth) |
| HTTP 方法 | GET / POST / PUT / PATCH / DELETE |
| 分页参数 | `page` (默认1) + `page_size` (默认20) |
| 时间格式 | ISO 8601: `2026-07-16T08:00:00Z` |
| 错误码 | 业务错误码 4xx / 5xx + 统一 error 结构 |

### 1.2 统一响应结构

**成功响应：**
```json
{
  "code": 200,
  "data": {},
  "message": "success"
}
```

**错误响应：**
```json
{
  "code": 400,
  "error": {
    "code": "INVALID_PARAMETERS",
    "message": "参数校验失败",
    "details": [{ "field": "email", "reason": "邮箱格式不正确" }]
  }
}
```

### 1.3 全局错误码

| 错误码 | HTTP 状态码 | 说明 |
|--------|------------|------|
| UNAUTHORIZED | 401 | 未认证 / Token 过期 |
| FORBIDDEN | 403 | 无权限 |
| NOT_FOUND | 404 | 资源不存在 |
| RATE_LIMITED | 429 | 请求频率超限 |
| INTERNAL_ERROR | 500 | 服务器内部错误 |
| VALIDATION_ERROR | 422 | 参数校验失败 |

---

## 2. Auth API（认证接口）

### 2.1 登录

```
POST /api/v1/auth/login
```

**Request Body:**
```json
{
  "email": "jiaqi@example.com",
  "password": "********"
}
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "user": {
      "id": "uuid",
      "email": "jiaqi@example.com",
      "name": "钟佳琪",
      "avatar_url": null
    },
    "session": {
      "access_token": "eyJhbG...",
      "refresh_token": "eyJhbG...",
      "expires_in": 3600
    }
  },
  "message": "登录成功"
}
```

**错误码：**
| 错误码 | HTTP | 说明 |
|--------|------|------|
| INVALID_CREDENTIALS | 401 | 邮箱或密码错误 |
| USER_NOT_FOUND | 404 | 用户不存在 |
| RATE_LIMITED | 429 | 登录尝试过于频繁 |

---

### 2.2 注册

```
POST /api/v1/auth/register
```

**Request Body:**
```json
{
  "email": "jiaqi@example.com",
  "password": "********",
  "name": "钟佳琪"
}
```

**Success Response (201):**
```json
{
  "code": 201,
  "data": {
    "user": { "id": "uuid", "email": "jiaqi@example.com", "name": "钟佳琪" },
    "session": { "access_token": "...", "refresh_token": "...", "expires_in": 3600 }
  },
  "message": "注册成功"
}
```

**错误码：**
| 错误码 | HTTP | 说明 |
|--------|------|------|
| EMAIL_EXISTS | 409 | 邮箱已被注册 |
| WEAK_PASSWORD | 422 | 密码强度不足 |
| INVALID_EMAIL | 422 | 邮箱格式无效 |

---

### 2.3 登出

```
POST /api/v1/auth/logout
```

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{ "code": 200, "message": "已登出" }
```

---

### 2.4 获取当前用户信息

```
GET /api/v1/auth/me
```

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "id": "uuid",
    "email": "jiaqi@example.com",
    "name": "钟佳琪",
    "avatar_url": null,
    "created_at": "2026-07-01T00:00:00Z"
  }
}
```

---

### 2.5 重置密码

```
POST /api/v1/auth/reset-password
```

**Request Body:**
```json
{ "email": "jiaqi@example.com" }
```

**Success Response (200):**
```json
{ "code": 200, "message": "密码重置链接已发送至您的邮箱" }
```

---

## 3. Plan API（计划接口）

### 3.1 获取今日计划

```
GET /api/v1/plans/today
```

**Headers:** `Authorization: Bearer <token>`

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "id": "uuid",
    "date": "2026-07-16",
    "total_study_minutes": 240,
    "total_fitness_minutes": 60,
    "status": "active",
    "ai_summary": "今天共 4 项学习任务、2 项健身任务，建议优先完成高数复习。",
    "tasks": [
      {
        "id": "uuid",
        "type": "study",
        "title": "高数第三章复习",
        "description": "重点复习积分部分",
        "estimated_minutes": 120,
        "actual_minutes": 0,
        "priority": 1,
        "status": "todo",
        "category": "数学",
        "subject": "高等数学",
        "sort_order": 0,
        "resource_url": null,
        "resource_type": null
      }
    ]
  }
}
```

---

### 3.2 获取指定日期的计划

```
GET /api/v1/plans?date=2026-07-16
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| date | string | 是 | 日期 (YYYY-MM-DD) |

---

### 3.3 创建 / 更新计划

```
POST /api/v1/plans
```

**Request Body:**
```json
{
  "date": "2026-07-16",
  "tasks": [
    {
      "type": "study",
      "title": "英语听力练习",
      "description": "完成 Unit 5 听力",
      "estimated_minutes": 60,
      "priority": 2,
      "category": "英语",
      "subject": "大学英语"
    }
  ]
}
```

---

### 3.4 获取计划列表 (日历视图)

```
GET /api/v1/plans?month=2026-07
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| month | string | 是 | 月份 (YYYY-MM) |

**Success Response (200):**
```json
{
  "code": 200,
  "data": [
    {
      "date": "2026-07-01",
      "total_study_minutes": 180,
      "total_fitness_minutes": 45,
      "status": "completed",
      "task_count": 5,
      "completed_count": 5
    }
  ]
}
```

---

## 4. Task API（任务接口）

### 4.1 创建任务

```
POST /api/v1/tasks
```

**Request Body:**
```json
{
  "plan_id": "uuid",
  "type": "study",
  "title": "线性代数练习题",
  "description": "完成第二章习题",
  "estimated_minutes": 90,
  "priority": 2,
  "category": "数学",
  "subject": "线性代数"
}
```

**Success Response (201):**
```json
{
  "code": 201,
  "data": {
    "id": "uuid",
    "plan_id": "uuid",
    "type": "study",
    "title": "线性代数练习题",
    "description": "完成第二章习题",
    "estimated_minutes": 90,
    "actual_minutes": 0,
    "priority": 2,
    "status": "todo",
    "sort_order": 3,
    "category": "数学",
    "subject": "线性代数",
    "created_at": "2026-07-16T10:00:00Z"
  },
  "message": "任务创建成功"
}
```

---

### 4.2 更新任务

```
PATCH /api/v1/tasks/:id
```

**Request Body:**
```json
{
  "title": "更新后的标题",
  "estimated_minutes": 60,
  "priority": 1
}
```

---

### 4.3 任务打卡 (变更状态)

```
PATCH /api/v1/tasks/:id/check-in
```

**Request Body:**
```json
{
  "status": "done",
  "actual_minutes": 45
}
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "id": "uuid",
    "status": "done",
    "actual_minutes": 45,
    "completed_at": "2026-07-16T11:30:00Z"
  },
  "message": "打卡成功 !"
}
```

---

### 4.4 删除任务

```
DELETE /api/v1/tasks/:id
```

**Success Response (200):**
```json
{ "code": 200, "message": "任务已删除" }
```

---

### 4.5 批量更新任务排序

```
PATCH /api/v1/tasks/reorder
```

**Request Body:**
```json
{
  "tasks": [
    { "id": "uuid1", "sort_order": 0 },
    { "id": "uuid2", "sort_order": 1 },
    { "id": "uuid3", "sort_order": 2 }
  ]
}
```

---

## 5. Focus API（专注接口）

### 5.1 开始专注

```
POST /api/v1/focus/start
```

**Request Body:**
```json
{
  "task_id": "uuid",
  "duration_minutes": 25
}
```

**Success Response (201):**
```json
{
  "code": 201,
  "data": {
    "id": "uuid",
    "task_id": "uuid",
    "started_at": "2026-07-16T14:00:00Z",
    "duration_minutes": 25,
    "status": "active"
  },
  "message": "专注模式已开启"
}
```

---

### 5.2 结束专注

```
PATCH /api/v1/focus/:id/stop
```

**Request Body:**
```json
{
  "interruptions": 1,
  "notes": "被电话打断一次"
}
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "id": "uuid",
    "task_id": "uuid",
    "started_at": "2026-07-16T14:00:00Z",
    "ended_at": "2026-07-16T14:25:00Z",
    "duration_minutes": 25,
    "status": "completed",
    "interruptions": 1
  },
  "message": "专注结束，已完成 25 分钟"
}
```

---

### 5.3 获取专注记录

```
GET /api/v1/focus?date=2026-07-16
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| date | string | 否 | 日期筛选 |
| page | int | 否 | 页码，默认 1 |
| page_size | int | 否 | 每页条数，默认 20 |

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "sessions": [
      {
        "id": "uuid",
        "task_title": "高数第三章复习",
        "started_at": "2026-07-16T14:00:00Z",
        "ended_at": "2026-07-16T14:25:00Z",
        "duration_minutes": 25,
        "status": "completed",
        "interruptions": 0
      }
    ],
    "total": 1,
    "total_minutes": 25,
    "page": 1,
    "page_size": 20
  }
}
```

---

### 5.4 获取今日专注统计

```
GET /api/v1/focus/stats/today
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "total_sessions": 4,
    "total_minutes": 100,
    "completed_sessions": 3,
    "interrupted_sessions": 1,
    "average_duration": 25
  }
}
```

---

## 6. Fitness API（健身接口）

### 6.1 创建健身记录

```
POST /api/v1/fitness/records
```

**Request Body:**
```json
{
  "task_id": "uuid",
  "exercises": [
    {
      "exercise_name": "哑铃弯举",
      "sets": 4,
      "reps": 12,
      "weight": 8
    },
    {
      "exercise_name": "俯身划船",
      "sets": 4,
      "reps": 10,
      "weight": 12
    }
  ]
}
```

**Success Response (201):**
```json
{
  "code": 201,
  "data": {
    "record_id": "uuid",
    "task_id": "uuid",
    "exercises": [
      { "name": "哑铃弯举", "sets": 4, "reps": 12, "weight": 8 },
      { "name": "俯身划船", "sets": 4, "reps": 10, "weight": 12 }
    ],
    "completed_at": "2026-07-16T16:00:00Z"
  },
  "message": "健身记录已保存"
}
```

---

### 6.2 获取健身记录

```
GET /api/v1/fitness/records?date=2026-07-16
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| date | string | 否 | 日期筛选 |
| task_id | string | 否 | 按任务筛选 |

---

### 6.3 动作库

```
GET /api/v1/fitness/exercises
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": [
    {
      "id": "uuid",
      "name": "哑铃弯举",
      "category": "手臂",
      "muscle_group": "肱二头肌",
      "difficulty": "beginner",
      "image_url": null,
      "video_url": null,
      "instructions": "站立，双手持哑铃，肘部固定，向上弯举..."
    }
  ]
}
```

---

## 7. AI API（AI 接口）

### 7.1 发送消息

```
POST /api/v1/ai/chat
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "message": "今天帮我安排学习计划",
  "conversation_id": "uuid"
}
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "reply": "好的！根据你的课程进度，今天建议：
1. 高数第三章复习 (2h)
2. 英语听力 Unit 5 (1h)
3. 线性代数练习题 (1.5h)
4. 健身：上肢训练 (1h)",
    "conversation_id": "uuid",
    "suggestions": [
      "生成今日学习计划",
      "分析本周学习数据",
      "调整任务优先级"
    ],
    "token_usage": 456
  },
  "message": "success"
}
```

**错误码：**
| 错误码 | HTTP | 说明 |
|--------|------|------|
| QUOTA_EXCEEDED | 429 | Token 配额不足 |
| AI_SERVICE_ERROR | 502 | AI 服务异常 |
| INVALID_MESSAGE | 422 | 消息内容为空或过长 |

---

### 7.2 获取历史消息

```
GET /api/v1/ai/messages?conversation_id=uuid
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| conversation_id | string | 否 | 会话 ID，为空返回最近 N 条 |
| limit | int | 否 | 返回条数，默认 50 |

---

### 7.3 AI 重新排课

```
POST /api/v1/ai/reschedule
```

**Request Body:**
```json
{
  "date": "2026-07-16",
  "preferences": {
    "priority_subjects": ["高等数学"],
    "preferred_time": "morning",
    "fitness_first": false
  }
}
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "original_plan": { /* 原计划 */ },
    "new_plan": { /* 重新排序后的计划 */ },
    "reason": "将高数调整到上午，因为你在上午的学习效率最高。"
  }
}
```

---

### 7.4 AI 报表分析

```
GET /api/v1/ai/report?type=weekly&date=2026-07-16
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | string | 是 | weekly | monthly |
| date | string | 是 | 所属周的任意日期 |

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "summary": "本周学习总时长 15 小时，比上周增加 20%。高数完成率 100%。",
    "highlights": ["连续 5 天完成计划", "跑步配速提升 10%"],
    "suggestions": ["建议增加英语听力时间", "适当降低健身强度"]
  }
}
```

---

## 8. Stats API（统计接口）

### 8.1 获取统计概览

```
GET /api/v1/stats/overview
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "today": {
      "study_minutes": 120,
      "fitness_minutes": 45,
      "tasks_completed": 3,
      "tasks_total": 5,
      "focus_minutes": 100
    },
    "weekly": {
      "total_study_hours": 18.5,
      "total_fitness_hours": 5,
      "avg_daily_focus": 95,
      "streak_days": 7
    },
    "all_time": {
      "total_study_hours": 156,
      "total_fitness_hours": 42,
      "total_focus_sessions": 189,
      "joined_days": 16
    }
  }
}
```

---

### 8.2 获取日历数据

```
GET /api/v1/stats/calendar?month=2026-07
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| month | string | 是 | 月份 (YYYY-MM) |

**Success Response (200):**
```json
{
  "code": 200,
  "data": [
    {
      "date": "2026-07-01",
      "study_minutes": 180,
      "fitness_minutes": 60,
      "completion_rate": 100,
      "has_plan": true
    }
  ]
}
```

---

### 8.3 获取趋势数据

```
GET /api/v1/stats/trends?period=weekly&metric=study_minutes
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| period | string | 是 | weekly | monthly | daily |
| metric | string | 是 | study_minutes | fitness_minutes | completion_rate | focus_minutes |
| start_date | string | 否 | 开始日期 |
| end_date | string | 否 | 结束日期 |

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "metric": "study_minutes",
    "period": "weekly",
    "points": [
      { "date": "2026-07-10", "value": 900 },
      { "date": "2026-07-11", "value": 720 },
      { "date": "2026-07-12", "value": 960 },
      { "date": "2026-07-13", "value": 840 },
      { "date": "2026-07-14", "value": 1080 },
      { "date": "2026-07-15", "value": 600 },
      { "date": "2026-07-16", "value": 720 }
    ],
    "average": 831.4,
    "trend": "up",
    "change_percent": 12.5
  }
}
```

---

### 8.4 获取学科进度统计

```
GET /api/v1/stats/subjects
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": [
    {
      "subject": "高等数学",
      "total_hours": 45,
      "progress_percent": 60,
      "completed_lessons": 18,
      "total_lessons": 30
    },
    {
      "subject": "大学英语",
      "total_hours": 30,
      "progress_percent": 45,
      "completed_lessons": 9,
      "total_lessons": 20
    }
  ]
}
```

---

## 9. Diet API（饮食接口）

### 9.1 记录饮食

```
POST /api/v1/diet/meals
```

**Request Body:**
```json
{
  "date": "2026-07-16",
  "meal_type": "lunch",
  "foods": [
    { "name": "白米饭", "amount": "200g", "calories": 260, "protein": 4, "carbs": 60, "fat": 0.5 },
    { "name": "煎鸡胸肉", "amount": "150g", "calories": 165, "protein": 31, "carbs": 0, "fat": 3.6 },
    { "name": "西兰花", "amount": "100g", "calories": 34, "protein": 2.8, "carbs": 6, "fat": 0.4 }
  ],
  "total_calories": 459,
  "notes": "午餐吃得比较健康"
}
```

**Success Response (201):**
```json
{
  "code": 201,
  "data": {
    "id": "uuid",
    "meal_type": "lunch",
    "total_calories": 459,
    "foods_count": 3
  },
  "message": "饮食记录已保存"
}
```

---

### 9.2 获取指定日期饮食

```
GET /api/v1/diet/meals?date=2026-07-16
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": [
    {
      "id": "uuid",
      "meal_type": "breakfast",
      "foods": [/* ... */],
      "total_calories": 350,
      "notes": null,
      "created_at": "2026-07-16T07:30:00Z"
    },
    {
      "id": "uuid",
      "meal_type": "lunch",
      "foods": [/* ... */],
      "total_calories": 459,
      "notes": null,
      "created_at": "2026-07-16T12:00:00Z"
    }
  ],
  "summary": {
    "total_calories": 1380,
    "meal_count": 3
  }
}
```

---

### 9.3 获取营养统计

```
GET /api/v1/diet/stats?date=2026-07-16
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "daily_calories": 1380,
    "protein": 65,
    "carbs": 160,
    "fat": 35,
    "water_glasses": 6,
    "calorie_goal": 1600,
    "calorie_percentage": 86
  }
}
```

---

### 9.4 记录喝水

```
POST /api/v1/diet/water
```

**Request Body:**
```json
{
  "date": "2026-07-16",
  "glasses": 1
}
```

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "date": "2026-07-16",
    "total_glasses": 6,
    "goal": 8
  },
  "message": "已记录 1 杯水"
}
```

---

### 9.5 删除饮食记录

```
DELETE /api/v1/diet/meals/:id
```

**Success Response (200):**
```json
{ "code": 200, "message": "饮食记录已删除" }
```

---

## 10. Body API（身体指标接口）

### 10.1 记录身体指标

```
POST /api/v1/body/metrics
```

**Request Body:**
```json
{
  "date": "2026-07-16",
  "weight": 55.5,
  "waist_circumference": 65,
  "hip_circumference": 88,
  "body_fat_percentage": 22.5,
  "notes": "晨起空腹测量"
}
```

**Success Response (201):**
```json
{
  "code": 201,
  "data": {
    "id": "uuid",
    "date": "2026-07-16",
    "weight": 55.5,
    "waist_circumference": 65,
    "hip_circumference": 88
  },
  "message": "身体指标已记录"
}
```

---

### 10.2 获取身体指标趋势

```
GET /api/v1/body/metrics?period=weekly
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| period | string | 否 | weekly | monthly | quarterly (默认 weekly) |
| start_date | string | 否 | 开始日期 |
| end_date | string | 否 | 结束日期 |

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "metrics": [
      {
        "date": "2026-07-10",
        "weight": 56.0,
        "waist_circumference": 65.5,
        "hip_circumference": 88.5,
        "body_fat_percentage": 22.8
      },
      {
        "date": "2026-07-16",
        "weight": 55.5,
        "waist_circumference": 65.0,
        "hip_circumference": 88.0,
        "body_fat_percentage": 22.5
      }
    ],
    "changes": {
      "weight": -0.5,
      "waist_circumference": -0.5,
      "hip_circumference": -0.5,
      "body_fat_percentage": -0.3
    }
  }
}
```

---

### 10.3 更新身体指标

```
PATCH /api/v1/body/metrics/:id
```

**Request Body:**
```json
{
  "weight": 55.2,
  "notes": "下午测量略有变化"
}
```

---

## 11. Notification API（通知接口）

### 11.1 获取通知列表

```
GET /api/v1/notifications
```

**Query Parameters:**
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | int | 否 | 页码 |
| page_size | int | 否 | 每页条数 |
| unread_only | bool | 否 | 仅未读 |

**Success Response (200):**
```json
{
  "code": 200,
  "data": {
    "notifications": [
      {
        "id": "uuid",
        "title": "该开始学习啦 !",
        "body": "今天的高数复习计划已就绪",
        "type": "reminder",
        "scheduled_at": "2026-07-16T09:00:00Z",
        "read_at": null,
        "created_at": "2026-07-16T08:00:00Z"
      }
    ],
    "unread_count": 3,
    "total": 12,
    "page": 1,
    "page_size": 20
  }
}
```

---

### 11.2 标记已读

```
PATCH /api/v1/notifications/read
```

**Request Body:**
```json
{
  "ids": ["uuid1", "uuid2"]
}
```

**Success Response (200):**
```json
{ "code": 200, "message": "已标记 2 条通知为已读" }
```

---

### 11.3 标记全部已读

```
PATCH /api/v1/notifications/read-all
```

**Success Response (200):**
```json
{ "code": 200, "message": "已全部标记为已读" }
```

---

## 12. Server Actions 方案

对于频繁调用的数据变更操作，推荐使用 Next.js Server Actions 替代 API Routes，减少客户端请求开销。

### 12.1 定义示例

```typescript
// app/_actions/plan.ts
'use server'

import { createServerActionClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { revalidatePath } from 'next/cache'

export async function checkInTask(taskId: string, status: string, actualMinutes: number) {
  const supabase = createServerActionClient({ cookies })

  const { data, error } = await supabase
    .from('tasks')
    .update({ status, actual_minutes: actualMinutes, completed_at: new Date().toISOString() })
    .eq('id', taskId)

  if (error) throw new Error('Failed to update task')

  revalidatePath('/')
  return { success: true, data }
}

export async function createDailyPlan(formData: FormData) {
  const supabase = createServerActionClient({ cookies })
  const date = formData.get('date') as string
  // ... 业务逻辑
  revalidatePath('/plan')
}
```

### 12.2 适用场景对比

| 场景 | 推荐方式 | 原因 |
|------|----------|------|
| 表单提交 | Server Actions | 无需额外 API 调用，直接操作 DB |
| 第三方集成 | API Routes | 需要公开接口供外部调用 |
| 移动端 / PWA | API Routes | 需要统一 REST 接口 |
| 数据查询 | API Routes | 支持缓存和复杂查询参数 |
| 简单状态变更 | Server Actions | 减少网络往返，速度快 |

---

## 13. 接口安全与限流

### 13.1 速率限制

| 接口 | 限制策略 | 限制值 |
|------|----------|--------|
| Auth API | 基于 IP + 邮箱 | 5次/分钟 |
| AI API | 基于用户 ID | 20次/分钟 |
| 通用 API | 基于用户 ID | 100次/分钟 |

### 13.2 认证校验

所有 API（除 auth 外）需验证 JWT：

```typescript
// middleware.ts
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'

export async function middleware(req: Request) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })
  await supabase.auth.getSession()
  return res
}
```

### 13.3 接口版本管理

- URL 路径版本：`/api/v1/...`
- 向后兼容的变更直接更新
- 破坏性变更升级版本号为 v2
- 旧版本维护期：6 个月
