# Summer40 AI — 数据库设计文档

> **项目名称**：Summer40 AI — AI暑假成长助手
> **目标用户**：钟佳琪，20岁大学生
> **技术栈**：Supabase (PostgreSQL) + Row Level Security

---

## 1. 数据库整体架构

### 1.1 设计原则

- **最小权限原则**：所有表启用 RLS，按角色和用户 ID 精确控制访问
- **软删除优先**：关键业务表不物理删除，使用 \`deleted_at\` 标记
- **时间戳标准化**：所有表统一 \`created_at\` / \`updated_at\` 字段
- **外键索引**：所有外键字段和频繁查询字段建立索引
- **UUID 主键**：所有表使用 UUID v4 作为主键，避免自增 ID 暴露数据量
- **JSONB 灵活扩展**：支持动态字段的业务场景使用 JSONB 类型

### 1.2 实体关系概述

\`\`\`
users ──┬── daily_plans ──── tasks ──┬── exercise_details
         │                            ├── focus_sessions
         │                            └── fitness_records
         ├── ai_messages
         ├── body_metrics
         ├── meals
         ├── study_progress
         └── notifications
\`\`\`

---

## 2. 核心表定义

### 2.1 users（用户表）

用户基础信息表，由 Supabase Auth 自动管理，扩展自定义字段。

\`\`\`sql
CREATE TABLE public.users (
    id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email           VARCHAR(255) NOT NULL,
    name            VARCHAR(100),
    avatar_url      TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_users_email ON public.users(email);

-- RLS：用户只能读写自己的数据
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY user_select_own ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY user_update_own ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- 自动创建用户扩展信息（触发器）
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, name, avatar_url)
    VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'name', NEW.raw_user_meta_data->>'avatar_url');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
\`\`\`

**字段说明：**

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | UUID | PK, FK → auth.users | Supabase Auth 用户 ID |
| email | VARCHAR(255) | NOT NULL, UNIQUE | 注册邮箱 |
| name | VARCHAR(100) | NULLABLE | 用户昵称 |
| avatar_url | TEXT | NULLABLE | 头像 URL（OAuth 或上传） |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 注册时间 |
| updated_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() | 更新时间 |

---

### 2.2 daily_plans（每日计划表）

每位用户每天生成一份计划，AI 自动生成摘要。

\`\`\`sql
CREATE TABLE public.daily_plans (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    date                DATE NOT NULL,
    total_study_minutes INTEGER NOT NULL DEFAULT 0,
    total_fitness_minutes INTEGER NOT NULL DEFAULT 0,
    status              VARCHAR(20) NOT NULL DEFAULT 'active'
                        CHECK (status IN ('active', 'completed', 'cancelled')),
    ai_summary          TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, date)
);

-- 索引
CREATE INDEX idx_daily_plans_user_date ON public.daily_plans(user_id, date);
CREATE INDEX idx_daily_plans_status ON public.daily_plans(status);

-- RLS
ALTER TABLE public.daily_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY plan_select ON public.daily_plans
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY plan_insert ON public.daily_plans
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY plan_update ON public.daily_plans
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY plan_delete ON public.daily_plans
    FOR DELETE USING (auth.uid() = user_id);
\`\`\`

**字段说明：**

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | UUID | PK | 计划 ID |
| user_id | UUID | FK, NOT NULL | 用户 ID |
| date | DATE | NOT NULL, UNIQUE(user_id,date) | 计划日期 |
| total_study_minutes | INTEGER | DEFAULT 0 | 学习总时长（分钟） |
| total_fitness_minutes | INTEGER | DEFAULT 0 | 健身总时长（分钟） |
| status | VARCHAR(20) | CHECK(status IN ...) | 计划状态：active / completed / cancelled |
| ai_summary | TEXT | NULLABLE | AI 生成的日总结 |
| created_at | TIMESTAMPTZ | NOT NULL | 创建时间 |
| updated_at | TIMESTAMPTZ | NOT NULL | 更新时间 |

---

### 2.3 tasks（任务表）

每日计划下的具体任务，支持学习和健身两种类型。

\`\`\`sql
CREATE TABLE public.tasks (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plan_id           UUID NOT NULL REFERENCES public.daily_plans(id) ON DELETE CASCADE,
    type              VARCHAR(20) NOT NULL CHECK (type IN ('study', 'fitness')),
    title             VARCHAR(255) NOT NULL,
    description       TEXT,
    estimated_minutes INTEGER NOT NULL DEFAULT 30,
    actual_minutes    INTEGER DEFAULT 0,
    priority          INTEGER NOT NULL DEFAULT 2 CHECK (priority BETWEEN 1 AND 3),
    status            VARCHAR(20) NOT NULL DEFAULT 'todo'
                      CHECK (status IN ('todo', 'in_progress', 'done', 'skipped')),
    sort_order        INTEGER NOT NULL DEFAULT 0,
    category          VARCHAR(100),
    subject           VARCHAR(100),
    resource_url      TEXT,
    resource_type     VARCHAR(50),
    completed_at      TIMESTAMPTZ,
    deleted_at        TIMESTAMPTZ,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_tasks_plan_id ON public.tasks(plan_id);
CREATE INDEX idx_tasks_user_lookup ON public.tasks(plan_id, status, sort_order);
CREATE INDEX idx_tasks_type ON public.tasks(type);
CREATE INDEX idx_tasks_status ON public.tasks(status);

-- RLS
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY task_select ON public.tasks
    FOR SELECT USING (
        EXISTS (SELECT 1 FROM public.daily_plans WHERE id = plan_id AND user_id = auth.uid())
    );

CREATE POLICY task_insert ON public.tasks
    FOR INSERT WITH CHECK (
        EXISTS (SELECT 1 FROM public.daily_plans WHERE id = plan_id AND user_id = auth.uid())
    );

CREATE POLICY task_update ON public.tasks
    FOR UPDATE USING (
        EXISTS (SELECT 1 FROM public.daily_plans WHERE id = plan_id AND user_id = auth.uid())
    );

CREATE POLICY task_delete ON public.tasks
    FOR DELETE USING (
        EXISTS (SELECT 1 FROM public.daily_plans WHERE id = plan_id AND user_id = auth.uid())
    );
\`\`\`

**字段说明：**

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | UUID | PK | 任务 ID |
| plan_id | UUID | FK, NOT NULL | 所属计划 ID |
| type | VARCHAR(20) | CHECK(type IN ...) | 任务类型：study / fitness |
| title | VARCHAR(255) | NOT NULL | 任务标题 |
| description | TEXT | NULLABLE | 任务描述 |
| estimated_minutes | INTEGER | DEFAULT 30 | 预估时长 |
| actual_minutes | INTEGER | DEFAULT 0 | 实际花费（分钟） |
| priority | INTEGER | CHECK(1-3) | 优先级：1高 / 2中 / 3低 |
| status | VARCHAR(20) | CHECK(status IN ...) | 任务状态 |
| sort_order | INTEGER | DEFAULT 0 | 排序序号 |
| category | VARCHAR(100) | NULLABLE | 类别（如"高数""英语"） |
| subject | VARCHAR(100) | NULLABLE | 学科 |
| resource_url | TEXT | NULLABLE | 关联资源链接 |
| resource_type | VARCHAR(50) | NULLABLE | 资源类型（video / doc / quiz） |
| completed_at | TIMESTAMPTZ | NULLABLE | 完成时间 |
| deleted_at | TIMESTAMPTZ | NULLABLE | 软删除时间 |
| created_at | TIMESTAMPTZ | NOT NULL | 创建时间 |
| updated_at | TIMESTAMPTZ | NOT NULL | 更新时间 |

---

### 2.4 exercise_details（健身动作详情表）

健身任务的具体动作分解。

\`\`\`sql
CREATE TABLE public.exercise_details (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id         UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
    exercise_name   VARCHAR(255) NOT NULL,
    sets            INTEGER DEFAULT 0,
    reps            INTEGER DEFAULT 0,
    weight          NUMERIC(6,2) DEFAULT 0,
    notes           TEXT,
    image_url       TEXT,
    video_url       TEXT,
    sort_order      INTEGER NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_exercise_details_task ON public.exercise_details(task_id);

-- RLS
ALTER TABLE public.exercise_details ENABLE ROW LEVEL SECURITY;

CREATE POLICY exercise_detail_select ON public.exercise_details
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.tasks t
            JOIN public.daily_plans p ON p.id = t.plan_id
            WHERE t.id = task_id AND p.user_id = auth.uid()
        )
    );

CREATE POLICY exercise_detail_insert ON public.exercise_details
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.tasks t
            JOIN public.daily_plans p ON p.id = t.plan_id
            WHERE t.id = task_id AND p.user_id = auth.uid()
        )
    );

CREATE POLICY exercise_detail_update ON public.exercise_details
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.tasks t
            JOIN public.daily_plans p ON p.id = t.plan_id
            WHERE t.id = task_id AND p.user_id = auth.uid()
        )
    );

CREATE POLICY exercise_detail_delete ON public.exercise_details
    FOR DELETE USING (
        EXISTS (
            SELECT 1 FROM public.tasks t
            JOIN public.daily_plans p ON p.id = t.plan_id
            WHERE t.id = task_id AND p.user_id = auth.uid()
        )
    );
\`\`\`

**字段说明：**

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | UUID | PK | 动作详情 ID |
| task_id | UUID | FK, NOT NULL | 所属任务 ID |
| exercise_name | VARCHAR(255) | NOT NULL | 动作名称 |
| sets | INTEGER | DEFAULT 0 | 组数 |
| reps | INTEGER | DEFAULT 0 | 每组的次数 |
| weight | NUMERIC(6,2) | DEFAULT 0 | 重量(kg) |
| notes | TEXT | NULLABLE | 备注 |
| image_url | TEXT | NULLABLE | 示范图片 URL |
| video_url | TEXT | NULLABLE | 示范视频 URL |
| sort_order | INTEGER | DEFAULT 0 | 排序序号 |
| created_at | TIMESTAMPTZ | NOT NULL | 创建时间 |
| updated_at | TIMESTAMPTZ | NOT NULL | 更新时间 |

---

### 2.5 focus_sessions（专注记录表）

番茄钟 / 专注时段的详细记录。

\`\`\`sql
CREATE TABLE public.focus_sessions (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id           UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
    started_at        TIMESTAMPTZ NOT NULL,
    ended_at          TIMESTAMPTZ,
    duration_minutes  INTEGER NOT NULL DEFAULT 25,
    status            VARCHAR(20) NOT NULL DEFAULT 'active'
                      CHECK (status IN ('active', 'completed', 'interrupted')),
    interruptions     INTEGER DEFAULT 0,
    notes             TEXT,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_focus_sessions_task ON public.focus_sessions(task_id);
CREATE INDEX idx_focus_sessions_range ON public.focus_sessions(started_at, ended_at);

-- RLS
ALTER TABLE public.focus_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY focus_select ON public.focus_sessions
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.tasks t
            JOIN public.daily_plans p ON p.id = t.plan_id
            WHERE t.id = task_id AND p.user_id = auth.uid()
        )
    );

CREATE POLICY focus_insert ON public.focus_sessions
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.tasks t
            JOIN public.daily_plans p ON p.id = t.plan_id
            WHERE t.id = task_id AND p.user_id = auth.uid()
        )
    );

CREATE POLICY focus_update ON public.focus_sessions
    FOR UPDATE USING (
        EXISTS (
            SELECT 1 FROM public.tasks t
            JOIN public.daily_plans p ON p.id = t.plan_id
            WHERE t.id = task_id AND p.user_id = auth.uid()
        )
    );
\`\`\`

**字段说明：**

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | UUID | PK | 会话 ID |
| task_id | UUID | FK, NOT NULL | 关联任务 ID |
| started_at | TIMESTAMPTZ | NOT NULL | 开始时间 |
| ended_at | TIMESTAMPTZ | NULLABLE | 结束时间 |
| duration_minutes | INTEGER | DEFAULT 25 | 计划专注时长 |
| status | VARCHAR(20) | CHECK(status IN ...) | 会话状态：active / completed / interrupted |
| interruptions | INTEGER | DEFAULT 0 | 中断次数 |
| notes | TEXT | NULLABLE | 备注 |
| created_at | TIMESTAMPTZ | NOT NULL | 记录时间 |

---

### 2.6 fitness_records（健身完成记录表）

每次完成健身动作的记录。

\`\`\`sql
CREATE TABLE public.fitness_records (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_id           UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
    exercise_type     VARCHAR(255) NOT NULL,
    sets              INTEGER DEFAULT 0,
    reps              INTEGER DEFAULT 0,
    weight            NUMERIC(6,2) DEFAULT 0,
    duration_minutes  INTEGER DEFAULT 0,
    completed_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    notes             TEXT,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_fitness_records_task ON public.fitness_records(task_id);
CREATE INDEX idx_fitness_records_completed ON public.fitness_records(completed_at);

-- RLS（同 exercise_details 模式）
ALTER TABLE public.fitness_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY fitness_record_select ON public.fitness_records FOR SELECT
    USING (EXISTS (SELECT 1 FROM public.tasks t JOIN public.daily_plans p ON p.id = t.plan_id WHERE t.id = task_id AND p.user_id = auth.uid()));
CREATE POLICY fitness_record_insert ON public.fitness_records FOR INSERT
    WITH CHECK (EXISTS (SELECT 1 FROM public.tasks t JOIN public.daily_plans p ON p.id = t.plan_id WHERE t.id = task_id AND p.user_id = auth.uid()));
CREATE POLICY fitness_record_update ON public.fitness_records FOR UPDATE
    USING (EXISTS (SELECT 1 FROM public.tasks t JOIN public.daily_plans p ON p.id = t.plan_id WHERE t.id = task_id AND p.user_id = auth.uid()));
CREATE POLICY fitness_record_delete ON public.fitness_records FOR DELETE
    USING (EXISTS (SELECT 1 FROM public.tasks t JOIN public.daily_plans p ON p.id = t.plan_id WHERE t.id = task_id AND p.user_id = auth.uid()));
\`\`\`

---

### 2.7 ai_messages（AI 对话记录表）

用户与 AI 助手的对话历史。

\`\`\`sql
CREATE TABLE public.ai_messages (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id           UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    role              VARCHAR(20) NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    content           TEXT NOT NULL,
    message_type      VARCHAR(50) DEFAULT 'chat'
                      CHECK (message_type IN ('chat', 'suggestion', 'schedule', 'summary')),
    metadata          JSONB DEFAULT '{}',
    token_usage       INTEGER DEFAULT 0,
    conversation_id   UUID,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_ai_messages_user ON public.ai_messages(user_id);
CREATE INDEX idx_ai_messages_conv ON public.ai_messages(conversation_id);
CREATE INDEX idx_ai_messages_type ON public.ai_messages(message_type);
CREATE INDEX idx_ai_messages_created ON public.ai_messages(created_at);

-- RLS
ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY ai_message_select ON public.ai_messages FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY ai_message_insert ON public.ai_messages FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY ai_message_delete ON public.ai_messages FOR DELETE USING (auth.uid() = user_id);
\`\`\`

**字段说明：**

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | UUID | PK | 消息 ID |
| user_id | UUID | FK, NOT NULL | 用户 ID |
| role | VARCHAR(20) | CHECK(role IN ...) | 消息角色：user / assistant / system |
| content | TEXT | NOT NULL | 消息内容 |
| message_type | VARCHAR(50) | CHECK(type IN ...) | 消息类型 |
| metadata | JSONB | DEFAULT '{}' | 扩展元数据（情绪分析、推荐等） |
| token_usage | INTEGER | DEFAULT 0 | Token 消耗数 |
| conversation_id | UUID | NULLABLE | 会话分组 ID |
| created_at | TIMESTAMPTZ | NOT NULL | 发送时间 |

---

### 2.8 body_metrics（身体指标表）

记录用户每日身体数据变化。

\`\`\`sql
CREATE TABLE public.body_metrics (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    date                DATE NOT NULL,
    weight              NUMERIC(5,2),
    waist_circumference NUMERIC(5,2),
    hip_circumference   NUMERIC(5,2),
    body_fat_percentage NUMERIC(4,1),
    notes               TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, date)
);

-- 索引
CREATE INDEX idx_body_metrics_user_date ON public.body_metrics(user_id, date);

-- RLS
ALTER TABLE public.body_metrics ENABLE ROW LEVEL SECURITY;
CREATE POLICY body_metrics_select ON public.body_metrics FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY body_metrics_insert ON public.body_metrics FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY body_metrics_update ON public.body_metrics FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY body_metrics_delete ON public.body_metrics FOR DELETE USING (auth.uid() = user_id);
\`\`\`

---

### 2.9 meals（饮食记录表）

记录每日饮食情况。

\`\`\`sql
CREATE TYPE meal_type AS ENUM ('breakfast', 'lunch', 'dinner', 'snack');

CREATE TABLE public.meals (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    date            DATE NOT NULL,
    meal_type       meal_type NOT NULL,
    foods           JSONB NOT NULL DEFAULT '[]',
    total_calories  INTEGER DEFAULT 0,
    notes           TEXT,
    image_url       TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- foods JSONB 结构示例：
-- [
--   { "name": "白米饭", "amount": "200g", "calories": 260, "protein": 4, "carbs": 60, "fat": 0.5 },
--   { "name": "煎鸡胸肉", "amount": "150g", "calories": 165, "protein": 31, "carbs": 0, "fat": 3.6 }
-- ]

-- 索引
CREATE INDEX idx_meals_user_date ON public.meals(user_id, date);
CREATE INDEX idx_meals_type ON public.meals(meal_type);

-- RLS
ALTER TABLE public.meals ENABLE ROW LEVEL SECURITY;
CREATE POLICY meals_select ON public.meals FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY meals_insert ON public.meals FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY meals_update ON public.meals FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY meals_delete ON public.meals FOR DELETE USING (auth.uid() = user_id);
\`\`\`

---

### 2.10 study_progress（学习进度表）

跟踪各学科的学习进度。

\`\`\`sql
CREATE TABLE public.study_progress (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    subject             VARCHAR(100) NOT NULL,
    total_progress_percent NUMERIC(5,2) DEFAULT 0,
    total_lessons       INTEGER DEFAULT 0,
    completed_lessons   INTEGER DEFAULT 0,
    total_quizzes       INTEGER DEFAULT 0,
    completed_quizzes   INTEGER DEFAULT 0,
    total_hours         NUMERIC(6,2) DEFAULT 0,
    last_studied_at     TIMESTAMPTZ,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, subject)
);

-- 索引
CREATE INDEX idx_study_progress_user ON public.study_progress(user_id);

-- RLS
ALTER TABLE public.study_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY study_progress_select ON public.study_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY study_progress_insert ON public.study_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY study_progress_update ON public.study_progress FOR UPDATE USING (auth.uid() = user_id);
\`\`\`

---

### 2.11 notifications（通知表）

推送通知的记录和调度。

\`\`\`sql
CREATE TABLE public.notifications (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    title           VARCHAR(255) NOT NULL,
    body            TEXT,
    type            VARCHAR(50) NOT NULL DEFAULT 'reminder'
                    CHECK (type IN ('reminder', 'motivation', 'achievement', 'system')),
    scheduled_at    TIMESTAMPTZ,
    sent_at         TIMESTAMPTZ,
    read_at         TIMESTAMPTZ,
    metadata        JSONB DEFAULT '{}',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_notifications_user ON public.notifications(user_id);
CREATE INDEX idx_notifications_scheduled ON public.notifications(scheduled_at) WHERE sent_at IS NULL;
CREATE INDEX idx_notifications_unread ON public.notifications(user_id, read_at) WHERE read_at IS NULL;

-- RLS
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY notifications_select ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY notifications_insert ON public.notifications FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY notifications_update ON public.notifications FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY notifications_delete ON public.notifications FOR DELETE USING (auth.uid() = user_id);
\`\`\`

---

## 3. ER 关系图（ASCII）

\`\`\`
┌─────────────────────────────────────────────────────────────────────────────┐
│                              users                                          │
│  id (PK) │ email │ name │ avatar_url │ created_at │ updated_at               │
└────────────┬────────────────────────────────────────────────────────────────┘
             │ 1
             │
    ┌────────┼──────────────────────────┬──────────────────┐
    │        │                          │                  │
    │  N     │ N                        │ N                │ N
    ▼        ▼                          ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ daily_plans   │  │ ai_messages  │  │ body_metrics │  │   meals      │
│ (PK) id       │  │ (PK) id      │  │ (PK) id      │  │ (PK) id      │
│ * user_id(FK) │  │ * user_id(FK)│  │ * user_id(FK)│  │ * user_id(FK)│
│ * date        │  │ * role       │  │ * weight     │  │ * meal_type  │
│ * status      │  │ * content    │  │ * waist      │  │ * foods(JSON)│
│ * ai_summary  │  │ * msg_type   │  │ * hip        │  │ * calories   │
└───────┬───────┘  └──────────────┘  └──────────────┘  └──────────────┘
        │ 1
        │
        │ N
  ┌─────┴──────────┐
  │    tasks        │
  │ (PK) id         │
  │ * plan_id(FK)   │
  │ * type          │
  │ * title         │
  │ * status        │
  │ * priority      │
  │ * sort_order    │
  └───┬───────────┬─┘
      │           │
      │  N        │ N
      ▼           ▼
┌────────────┐  ┌──────────────────┐
│ exercise   │  │ focus_sessions   │
│ _details   │  │ (PK) id          │
│ (PK) id    │  │ * task_id(FK)    │
│ * task_id  │  │ * started_at     │
│ * name     │  │ * ended_at       │
│ * sets/rep │  │ * duration       │
│ * weight   │  │ * status         │
└────────────┘  └──────────────────┘
                    │
                    │ N
               ┌────┴──────────┐
               │ fitness_records│
               │ (PK) id        │
               │ * task_id(FK)  │
               │ * exercise     │
               │ * sets/reps    │
               │ * completed_at │
               └────────────────┘

┌──────────────────┐
│ study_progress    │
│ (PK) id           │
│ * user_id(FK)     │
│ * subject         │
│ * progress        │
│ * lessons         │
└──────────────────┘

┌──────────────────┐
│ notifications     │
│ (PK) id           │
│ * user_id(FK)     │
│ * title           │
│ * body            │
│ * scheduled_at    │
│ * sent_at         │
│ * type            │
└──────────────────┘
\`\`\`

---

## 4. 索引策略总览

| 表名 | 索引名 | 字段 | 策略 |
|------|--------|------|------|
| users | idx_users_email | email | 唯一索引，加速登录查询 |
| daily_plans | idx_daily_plans_user_date | user_id, date | 复合唯一索引，每日计划查询 |
| daily_plans | idx_daily_plans_status | status | 活跃计划筛选 |
| tasks | idx_tasks_plan_id | plan_id | 外键关联查询 |
| tasks | idx_tasks_user_lookup | plan_id, status, sort_order | 复合索引，任务列表排序 |
| tasks | idx_tasks_type | type | 按类型筛选 study/fitness |
| focus_sessions | idx_focus_sessions_range | started_at, ended_at | 时间范围查询 |
| ai_messages | idx_ai_messages_conv | conversation_id | 按会话加载历史 |
| meals | idx_meals_user_date | user_id, date | 每日饮食查询 |
| notifications | idx_notifications_scheduled | scheduled_at | 待发送通知查询（部分索引） |

---

## 5. 存储过程与触发器

### 5.1 自动更新 daily_plans 的学习时长

\`\`\`sql
CREATE OR REPLACE FUNCTION public.update_plan_study_minutes()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE public.daily_plans
    SET total_study_minutes = (
        SELECT COALESCE(SUM(actual_minutes), 0)
        FROM public.tasks
        WHERE plan_id = NEW.plan_id AND type = 'study' AND status = 'done'
    )
    WHERE id = NEW.plan_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_task_complete_update_plan
    AFTER INSERT OR UPDATE OF actual_minutes, status ON public.tasks
    FOR EACH ROW
    WHEN (NEW.type = 'study' AND NEW.status = 'done')
    EXECUTE FUNCTION public.update_plan_study_minutes();
\`\`\`

### 5.2 更新 updated_at 通用触发器

\`\`\`sql
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 为所有需要 updated_at 的表绑定
CREATE TRIGGER trg_users_updated_at BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_daily_plans_updated_at BEFORE UPDATE ON public.daily_plans
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_tasks_updated_at BEFORE UPDATE ON public.tasks
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_body_metrics_updated_at BEFORE UPDATE ON public.body_metrics
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_meals_updated_at BEFORE UPDATE ON public.meals
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_study_progress_updated_at BEFORE UPDATE ON public.study_progress
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
\`\`\`

### 5.3 自动更新计划完成状态

\`\`\`sql
CREATE OR REPLACE FUNCTION public.check_plan_completion()
RETURNS TRIGGER AS $$
DECLARE
    total_count INTEGER;
    done_count INTEGER;
BEGIN
    SELECT COUNT(*), COUNT(*) FILTER (WHERE status = 'done')
    INTO total_count, done_count
    FROM public.tasks
    WHERE plan_id = NEW.plan_id AND deleted_at IS NULL;

    IF total_count > 0 AND total_count = done_count THEN
        UPDATE public.daily_plans
        SET status = 'completed'
        WHERE id = NEW.plan_id AND status = 'active';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trg_check_plan_completion
    AFTER UPDATE OF status ON public.tasks
    FOR EACH ROW
    WHEN (NEW.status = 'done' OR OLD.status = 'done')
    EXECUTE FUNCTION public.check_plan_completion();
\`\`\`

---

## 6. 数据归档与清理策略

| 表 | 归档策略 | 保留周期 |
|------|----------|----------|
| focus_sessions | 按月分区表归档 | 6个月后归档到 cold storage |
| ai_messages | 保留最近 N 条活跃消息，旧消息 JSON 压缩 | 最近 500 条活跃，其余冷存储 |
| notifications | 发送后 30 天清理已读通知 | 30 天 |
| fitness_records | 按季度归档 | 12 个月 |
| body_metrics | 永久保存，定期汇总 | 不删除 |

---

## 7. 安全与合规

- **RLS 隔离**：所有用户数据通过 Row Level Security 隔离，用户只能访问自己的数据
- **邮箱脱敏**：在业务日志中脱敏显示邮箱地址
- **HTTPS 传输**：所有 API 调用均经过 HTTPS 加密
- **Token 安全**：AI 对话中不持久化明文 Token，仅记录用量
- **连接池限制**：数据库连接使用连接池，限制单个用户并发连接数
- **定期审计**：每月审计 RLS 策略和慢查询日志
- **备份策略**：PostgreSQL 每日全量备份 + 实时 WAL 归档

---

## 8. 迁移与版本管理

所有数据库变更通过 Supabase Migration 管理：

\`\`\`bash
# 创建新迁移
supabase migration new add_notifications_table

# 应用迁移
supabase db push

# 本地开发
supabase start
supabase db diff
\`\`\`

迁移文件命名规范：\`YYYYMMDD_HHMMSS_description.sql\`
