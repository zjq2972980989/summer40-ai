import { createChatCompletion, type ChatMessage } from './client';
import {
  SYSTEM_PROMPT_PLANNER,
  SYSTEM_PROMPT_ADJUSTER,
  SYSTEM_PROMPT_SUMMARY,
} from './prompts';
import { upsertPlan, createTask, getTasks, getUserTasksByDate } from '../supabase/queries';

// ─── Generate Daily Plan ──────────────────────────────────────
export async function generateDailyPlan(
  userId: string,
  date: string,
  context: {
    energyLevel?: number;
    goals?: string;
    existingEvents?: string;
    recentCompletion?: string;
  }
): Promise<{ data?: unknown; error?: string }> {
  const userContext = [
    日期：,
    context.energyLevel ? 今日精力水平：/5 : '',
    context.goals ? 目标与优先级： : '',
    context.existingEvents ? 已有日程： : '',
    context.recentCompletion ? 近期完成情况： : '',
  ]
    .filter(Boolean)
    .join('\n');

  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPT_PLANNER },
    { role: 'user', content: userContext || 请为  生成一份合理的每日计划。 },
  ];

  try {
    const { content } = await createChatCompletion(messages, {
      temperature: 0.8,
      max_tokens: 3000,
    });

    const plan = JSON.parse(content);

    // Save plan to DB
    const { data: savedPlan, error: planError } = await upsertPlan({
      user_id: userId,
      plan_date: date,
      title: plan.title,
      summary: plan.summary,
      energy_level: plan.energy_level,
    });

    if (planError) return { error: Failed to save plan:  };

    // Save tasks
    if (plan.tasks && Array.isArray(plan.tasks)) {
      for (const task of plan.tasks) {
        await createTask({
          plan_id: savedPlan!.id,
          user_id: userId,
          title: task.title,
          description: task.description,
          category: task.category || 'study',
          priority: task.priority || 2,
          start_time: task.start_time ? ${date}T:00Z : undefined,
          end_time: task.end_time ? ${date}T:00Z : undefined,
          estimated_min: task.estimated_min || 40,
        });
      }
    }

    return { data: savedPlan };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error generating plan';
    console.error('[generateDailyPlan]', message);
    return { error: message };
  }
}

// ─── Adjust Plan ──────────────────────────────────────────────
export async function adjustPlan(
  userId: string,
  reason: string,
  date: string
): Promise<{ data?: unknown; error?: string }> {
  // Fetch current plan & tasks
  const { data: currentPlan, error: planError } = await getUserTasksByDate(userId, date);
  if (planError) return { error: Failed to fetch current plan:  };

  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPT_ADJUSTER },
    {
      role: 'user',
      content: 当前计划：\n\n\n调整请求：,
    },
  ];

  try {
    const { content } = await createChatCompletion(messages, {
      temperature: 0.7,
      max_tokens: 3000,
    });

    const adjusted = JSON.parse(content);
    return { data: adjusted };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error adjusting plan';
    console.error('[adjustPlan]', message);
    return { error: message };
  }
}

// ─── Generate Daily Summary ───────────────────────────────────
export async function generateDailySummary(
  userId: string,
  date: string
): Promise<{ data?: unknown; error?: string }> {
  const { data: tasks, error: tasksError } = await getUserTasksByDate(userId, date);
  if (tasksError) return { error: Failed to fetch tasks:  };

  const completed = tasks.filter((t: any) => t.status === 'completed');
  const total = tasks.length;

  const summaryContext = [
    日期：,
    任务总数：,
    已完成：,
    完成率：%,
    '\n任务详情：',
    ...tasks.map(
      (t: any) => - []  (, 优先级)
    ),
  ].join('\n');

  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPT_SUMMARY },
    { role: 'user', content: summaryContext },
  ];

  try {
    const { content } = await createChatCompletion(messages, {
      temperature: 0.6,
      max_tokens: 1500,
    });

    const summary = JSON.parse(content);
    return { data: summary };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error generating summary';
    console.error('[generateDailySummary]', message);
    return { error: message };
  }
}

// ─── AI Suggestion (General Chat) ─────────────────────────────
export async function getAISuggestion(
  userId: string,
  query: string
): Promise<{ data?: string; error?: string }> {
  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: 你是 Summer，来自 Summer40 AI 的生活助手。你帮助用户管理时间、提高效率、保持健康。
回答要简洁、实用、有同理心。可以根据需要反问用户以获取更多信息。,
    },
    { role: 'user', content: query },
  ];

  try {
    const { content } = await createChatCompletion(messages, {
      temperature: 0.7,
      max_tokens: 2000,
    });
    return { data: content };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[getAISuggestion]', message);
    return { error: message };
  }
}
