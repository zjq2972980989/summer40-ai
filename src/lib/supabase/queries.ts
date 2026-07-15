import { supabase } from './client';
import type { PostgrestSingleResponse, PostgrestResponse } from '@supabase/supabase-js';

// ─── Utility ──────────────────────────────────────────────────
function handleResponse<T>(response: PostgrestSingleResponse<T> | PostgrestResponse<T>) {
  if (response.error) {
    console.error('[Supabase Error]', response.error.message, response.error.details);
    return { data: null, error: response.error };
  }
  return { data: response.data as T, error: null };
}

// ─── Users ────────────────────────────────────────────────────
export async function getUser(userId: string) {
  const response = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
  return handleResponse(response);
}

// ─── Daily Plans ──────────────────────────────────────────────
export async function getTodayPlan(userId: string) {
  const today = new Date().toISOString().slice(0, 10);
  return getPlanByDate(userId, today);
}

export async function getPlanByDate(userId: string, date: string) {
  const response = await supabase
    .from('daily_plans')
    .select('*')
    .eq('user_id', userId)
    .eq('plan_date', date)
    .single();
  return handleResponse(response);
}

export async function getPlansInRange(userId: string, fromDate: string, toDate: string) {
  const response = await supabase
    .from('daily_plans')
    .select('*')
    .eq('user_id', userId)
    .gte('plan_date', fromDate)
    .lte('plan_date', toDate)
    .order('plan_date', { ascending: true });
  return handleResponse(response);
}

export async function upsertPlan(plan: {
  user_id: string;
  plan_date: string;
  title?: string;
  summary?: string;
  energy_level?: number;
}) {
  const response = await supabase
    .from('daily_plans')
    .upsert(plan, { onConflict: 'user_id,plan_date' })
    .select()
    .single();
  return handleResponse(response);
}

// ─── Tasks ────────────────────────────────────────────────────
export async function getTasks(planId: string) {
  const response = await supabase
    .from('tasks')
    .select('*, exercise_details(*)')
    .eq('plan_id', planId)
    .order('sort_order', { ascending: true });
  return handleResponse(response);
}

export async function getUserTasksByDate(userId: string, date: string) {
  const response = await supabase
    .from('tasks')
    .select('*, exercise_details(*)')
    .eq('user_id', userId)
    .gte('created_at', ${date}T00:00:00Z)
    .lte('created_at', ${date}T23:59:59Z)
    .order('sort_order', { ascending: true });
  return handleResponse(response);
}

export async function createTask(taskData: {
  plan_id: string;
  user_id: string;
  title: string;
  description?: string;
  category?: string;
  priority?: number;
  start_time?: string;
  end_time?: string;
  estimated_min?: number;
}) {
  const response = await supabase
    .from('tasks')
    .insert(taskData)
    .select()
    .single();
  return handleResponse(response);
}

export async function updateTaskStatus(taskId: string, status: string) {
  const response = await supabase
    .from('tasks')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', taskId)
    .select()
    .single();
  return handleResponse(response);
}

export async function updateTask(taskId: string, data: Partial<{
  title: string;
  description: string;
  priority: number;
  status: string;
  sort_order: number;
  start_time: string;
  end_time: string;
  estimated_min: number;
  actual_min: number;
  category: string;
  tags: string[];
}>) {
  const response = await supabase
    .from('tasks')
    .update({ ...data, updated_at: new Date().toISOString() })
    .eq('id', taskId)
    .select()
    .single();
  return handleResponse(response);
}

export async function deleteTask(taskId: string) {
  const response = await supabase
    .from('tasks')
    .delete()
    .eq('id', taskId);
  return handleResponse(response);
}

// ─── Exercise Details ─────────────────────────────────────────
export async function createExerciseDetail(detail: {
  task_id: string;
  title: string;
  description?: string;
  duration_min?: number;
}) {
  const response = await supabase
    .from('exercise_details')
    .insert(detail)
    .select()
    .single();
  return handleResponse(response);
}

export async function updateExerciseDetail(id: string, data: Partial<{
  title: string;
  description: string;
  is_completed: boolean;
  duration_min: number;
}>) {
  const response = await supabase
    .from('exercise_details')
    .update({ ...data, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  return handleResponse(response);
}

// ─── Focus Sessions ───────────────────────────────────────────
export async function createFocusSession(sessionData: {
  user_id: string;
  task_id?: string;
  mode: 'pomodoro' | 'short_break' | 'long_break';
  target_min: number;
}) {
  const response = await supabase
    .from('focus_sessions')
    .insert(sessionData)
    .select()
    .single();
  return handleResponse(response);
}

export async function updateFocusSession(id: string, data: Partial<{
  ended_at: string;
  actual_sec: number;
  status: 'running' | 'completed' | 'interrupted';
  notes: string;
}>) {
  const response = await supabase
    .from('focus_sessions')
    .update(data)
    .eq('id', id)
    .select()
    .single();
  return handleResponse(response);
}

export async function getFocusSessions(userId: string, date: string) {
  const response = await supabase
    .from('focus_sessions')
    .select('*')
    .eq('user_id', userId)
    .gte('started_at', ${date}T00:00:00Z)
    .lte('started_at', ${date}T23:59:59Z)
    .order('started_at', { ascending: false });
  return handleResponse(response);
}

// ─── Fitness Records ──────────────────────────────────────────
export async function createFitnessRecord(recordData: {
  user_id: string;
  record_date?: string;
  type: 'strength' | 'cardio' | 'flexibility' | 'sports' | 'other';
  exercise_name: string;
  sets?: number;
  reps?: number;
  weight_kg?: number;
  duration_min?: number;
  distance_km?: number;
  calories_burned?: number;
  intensity?: number;
  notes?: string;
}) {
  const response = await supabase
    .from('fitness_records')
    .insert(recordData)
    .select()
    .single();
  return handleResponse(response);
}

export async function getFitnessRecords(userId: string, date: string) {
  const response = await supabase
    .from('fitness_records')
    .select('*')
    .eq('user_id', userId)
    .eq('record_date', date)
    .order('created_at', { ascending: true });
  return handleResponse(response);
}

// ─── Body Metrics ─────────────────────────────────────────────
export async function getBodyMetrics(userId: string, limit = 30) {
  const response = await supabase
    .from('body_metrics')
    .select('*')
    .eq('user_id', userId)
    .order('record_date', { ascending: false })
    .limit(limit);
  return handleResponse(response);
}

export async function saveBodyMetric(metricData: {
  user_id: string;
  record_date?: string;
  weight_kg?: number;
  body_fat_pct?: number;
  muscle_kg?: number;
  waist_cm?: number;
  hip_cm?: number;
  sleep_hours?: number;
  sleep_quality?: number;
  stress_level?: number;
  water_glasses?: number;
  notes?: string;
}) {
  const response = await supabase
    .from('body_metrics')
    .upsert(metricData, { onConflict: 'user_id,record_date' })
    .select()
    .single();
  return handleResponse(response);
}

// ─── Meals ────────────────────────────────────────────────────
export async function getMeals(userId: string, date: string) {
  const response = await supabase
    .from('meals')
    .select('*')
    .eq('user_id', userId)
    .eq('record_date', date)
    .order('created_at', { ascending: true });
  return handleResponse(response);
}

export async function saveMeal(mealData: {
  user_id: string;
  record_date?: string;
  meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'drink';
  food_name: string;
  portion?: string;
  calories?: number;
  protein_g?: number;
  carbs_g?: number;
  fat_g?: number;
  fiber_g?: number;
  image_url?: string;
}) {
  const response = await supabase
    .from('meals')
    .insert(mealData)
    .select()
    .single();
  return handleResponse(response);
}

export async function deleteMeal(mealId: string) {
  const response = await supabase
    .from('meals')
    .delete()
    .eq('id', mealId);
  return handleResponse(response);
}

// ─── Study Progress ───────────────────────────────────────────
export async function getStudyProgress(userId: string) {
  const response = await supabase
    .from('study_progress')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });
  return handleResponse(response);
}

export async function updateStudyProgress(data: {
  user_id: string;
  subject: string;
  topic?: string;
  total_items?: number;
  completed_items?: number;
  total_min?: number;
  confidence?: number;
  next_review?: string;
  notes?: string;
}) {
  const response = await supabase
    .from('study_progress')
    .upsert(data, { onConflict: 'user_id,subject,topic' })
    .select()
    .single();
  return handleResponse(response);
}

// ─── AI Messages ──────────────────────────────────────────────
export async function getAIMessages(userId: string, sessionId?: string, limit = 50) {
  let query = supabase
    .from('ai_messages')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: true })
    .limit(limit);

  if (sessionId) {
    query = query.eq('session_id', sessionId);
  }

  const response = await query;
  return handleResponse(response);
}

export async function saveAIMessage(messageData: {
  user_id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  session_id?: string;
  token_count?: number;
  model?: string;
  metadata?: Record<string, unknown>;
}) {
  const response = await supabase
    .from('ai_messages')
    .insert(messageData)
    .select()
    .single();
  return handleResponse(response);
}

// ─── Stats ────────────────────────────────────────────────────
export async function getStats(userId: string, dateRange: { from: string; to: string }) {
  const { data: tasks, error: tasksError } = await supabase
    .from('tasks')
    .select('status, category, estimated_min, actual_min')
    .eq('user_id', userId)
    .gte('created_at', ${dateRange.from}T00:00:00Z)
    .lte('created_at', ${dateRange.to}T23:59:59Z);

  if (tasksError) return { data: null, error: tasksError };

  const { data: focus, error: focusError } = await supabase
    .from('focus_sessions')
    .select('actual_sec, status')
    .eq('user_id', userId)
    .gte('started_at', ${dateRange.from}T00:00:00Z)
    .lte('started_at', ${dateRange.to}T23:59:59Z);

  if (focusError) return { data: null, error: focusError };

  const { data: fitness, error: fitnessError } = await supabase
    .from('fitness_records')
    .select('calories_burned, duration_min')
    .eq('user_id', userId)
    .gte('record_date', dateRange.from)
    .lte('record_date', dateRange.to);

  if (fitnessError) return { data: null, error: fitnessError };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  const totalFocusSec =
    focus
      .filter((s) => s.status === 'completed')
      .reduce((acc, s) => acc + (s.actual_sec ?? 0), 0);
  const totalCalories =
    fitness.reduce((acc, r) => acc + (r.calories_burned ?? 0), 0);

  return {
    data: {
      tasks: { total: totalTasks, completed: completedTasks, rate: totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0 },
      focus: { totalSessions: focus.length, totalMinutes: Math.round(totalFocusSec / 60) },
      fitness: { totalCalories, totalWorkoutMin: fitness.reduce((acc, r) => acc + (r.duration_min ?? 0), 0) },
    },
    error: null,
  };
}
