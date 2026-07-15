-- ============================================================
-- Summer40 AI — Initial Schema
-- ============================================================

-- 0. Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- 1. 用户表 (Profiles)
-- ============================================================
CREATE TABLE public.users (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email         TEXT,
  display_name  TEXT,
  avatar_url    TEXT,
  timezone      TEXT DEFAULT 'Asia/Shanghai',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 2. 每日计划表
-- ============================================================
CREATE TABLE public.daily_plans (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  plan_date     DATE NOT NULL,
  title         TEXT,
  summary       TEXT,
  energy_level  SMALLINT CHECK (energy_level BETWEEN 1 AND 5),
  is_template   BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, plan_date)
);

-- ============================================================
-- 3. 任务表
-- ============================================================
CREATE TABLE public.tasks (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  plan_id       UUID NOT NULL REFERENCES public.daily_plans(id) ON DELETE CASCADE,
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  description   TEXT,
  category      TEXT NOT NULL DEFAULT 'study'
                CHECK (category IN ('study','work','fitness','health','life','social','other')),
  priority      SMALLINT NOT NULL DEFAULT 2 CHECK (priority BETWEEN 1 AND 5),
  status        TEXT NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending','in_progress','completed','cancelled')),
  sort_order    SMALLINT DEFAULT 0,
  start_time    TIMESTAMPTZ,
  end_time      TIMESTAMPTZ,
  estimated_min INT,
  actual_min    INT,
  tags          TEXT[] DEFAULT '{}',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 4. 动作详情表（任务下的子步骤）
-- ============================================================
CREATE TABLE public.exercise_details (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  task_id       UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  description   TEXT,
  sort_order    SMALLINT DEFAULT 0,
  duration_min  INT,
  is_completed  BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 5. 专注记录表 (Pomodoro)
-- ============================================================
CREATE TABLE public.focus_sessions (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  task_id       UUID REFERENCES public.tasks(id) ON DELETE SET NULL,
  mode          TEXT NOT NULL DEFAULT 'pomodoro'
                CHECK (mode IN ('pomodoro','short_break','long_break')),
  started_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  ended_at      TIMESTAMPTZ,
  target_min    INT NOT NULL DEFAULT 25,
  actual_sec    INT,
  status        TEXT NOT NULL DEFAULT 'running'
                CHECK (status IN ('running','completed','interrupted')),
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 6. 健身记录表
-- ============================================================
CREATE TABLE public.fitness_records (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  record_date   DATE NOT NULL DEFAULT CURRENT_DATE,
  type          TEXT NOT NULL
                CHECK (type IN ('strength','cardio','flexibility','sports','other')),
  exercise_name TEXT NOT NULL,
  sets          SMALLINT,
  reps          SMALLINT,
  weight_kg     NUMERIC(6,2),
  duration_min  SMALLINT,
  distance_km   NUMERIC(6,2),
  calories_burned INT,
  intensity     SMALLINT CHECK (intensity BETWEEN 1 AND 10),
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 7. 身体数据表
-- ============================================================
CREATE TABLE public.body_metrics (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  record_date   DATE NOT NULL DEFAULT CURRENT_DATE,
  weight_kg     NUMERIC(5,2),
  body_fat_pct  NUMERIC(4,1),
  muscle_kg     NUMERIC(5,2),
  waist_cm      NUMERIC(5,1),
  hip_cm        NUMERIC(5,1),
  sleep_hours   NUMERIC(3,1),
  sleep_quality SMALLINT CHECK (sleep_quality BETWEEN 1 AND 10),
  stress_level  SMALLINT CHECK (stress_level BETWEEN 1 AND 10),
  water_glasses SMALLINT,
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, record_date)
);

-- ============================================================
-- 8. 饮食记录表
-- ============================================================
CREATE TABLE public.meals (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  record_date   DATE NOT NULL DEFAULT CURRENT_DATE,
  meal_type     TEXT NOT NULL
                CHECK (meal_type IN ('breakfast','lunch','dinner','snack','drink')),
  food_name     TEXT NOT NULL,
  portion       TEXT,
  calories      INT,
  protein_g     NUMERIC(5,1),
  carbs_g       NUMERIC(5,1),
  fat_g         NUMERIC(5,1),
  fiber_g       NUMERIC(5,1),
  image_url     TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 9. 学习进度表
-- ============================================================
CREATE TABLE public.study_progress (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  subject       TEXT NOT NULL,
  topic         TEXT,
  total_items   INT DEFAULT 0,
  completed_items INT DEFAULT 0,
  total_min     INT DEFAULT 0,
  confidence    SMALLINT CHECK (confidence BETWEEN 1 AND 5),
  next_review   DATE,
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, subject, topic)
);

-- ============================================================
-- 10. AI 消息表
-- ============================================================
CREATE TABLE public.ai_messages (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  role          TEXT NOT NULL CHECK (role IN ('user','assistant','system')),
  content       TEXT NOT NULL,
  session_id    UUID,
  token_count   INT,
  model         TEXT DEFAULT 'gpt-4o-mini',
  metadata      JSONB DEFAULT '{}',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- Indexes
-- ============================================================
CREATE INDEX idx_daily_plans_user_date ON public.daily_plans(user_id, plan_date DESC);
CREATE INDEX idx_tasks_plan ON public.tasks(plan_id);
CREATE INDEX idx_tasks_user_status ON public.tasks(user_id, status);
CREATE INDEX idx_exercise_details_task ON public.exercise_details(task_id);
CREATE INDEX idx_focus_sessions_user_date ON public.focus_sessions(user_id, started_at DESC);
CREATE INDEX idx_fitness_records_user_date ON public.fitness_records(user_id, record_date DESC);
CREATE INDEX idx_body_metrics_user_date ON public.body_metrics(user_id, record_date DESC);
CREATE INDEX idx_meals_user_date ON public.meals(user_id, record_date DESC);
CREATE INDEX idx_study_progress_user ON public.study_progress(user_id);
CREATE INDEX idx_ai_messages_user_session ON public.ai_messages(user_id, session_id, created_at);

-- ============================================================
-- Row Level Security
-- ============================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercise_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.focus_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fitness_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;

-- Users: each user can only see/update their own row
CREATE POLICY user_self ON public.users
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- All user-owned data: scoped to auth.uid()
CREATE POLICY user_owned_daily_plans ON public.daily_plans
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY user_owned_tasks ON public.tasks
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY user_owned_exercise_details ON public.exercise_details
  USING (task_id IN (SELECT id FROM public.tasks WHERE user_id = auth.uid()))
  WITH CHECK (task_id IN (SELECT id FROM public.tasks WHERE user_id = auth.uid()));
CREATE POLICY user_owned_focus_sessions ON public.focus_sessions
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY user_owned_fitness_records ON public.fitness_records
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY user_owned_body_metrics ON public.body_metrics
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY user_owned_meals ON public.meals
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY user_owned_study_progress ON public.study_progress
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY user_owned_ai_messages ON public.ai_messages
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- ============================================================
-- Triggers — auto-update updated_at
-- ============================================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at
  BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_daily_plans_updated_at
  BEFORE UPDATE ON public.daily_plans FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_tasks_updated_at
  BEFORE UPDATE ON public.tasks FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_exercise_details_updated_at
  BEFORE UPDATE ON public.exercise_details FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_fitness_records_updated_at
  BEFORE UPDATE ON public.fitness_records FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_body_metrics_updated_at
  BEFORE UPDATE ON public.body_metrics FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_meals_updated_at
  BEFORE UPDATE ON public.meals FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_study_progress_updated_at
  BEFORE UPDATE ON public.study_progress FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
