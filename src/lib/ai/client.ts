import OpenAI from 'openai';

// ─── Client ───────────────────────────────────────────────────
const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error(
    'Missing OpenAI API key. Set NEXT_PUBLIC_OPENAI_API_KEY or OPENAI_API_KEY in your environment.'
  );
}

const openai = new OpenAI({
  apiKey,
  dangerouslyAllowBrowser: !!process.env.NEXT_PUBLIC_OPENAI_API_KEY,
});

// ─── Types ────────────────────────────────────────────────────
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatOptions {
  model?: string;
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
}

const DEFAULT_OPTIONS: ChatOptions = {
  model: 'gpt-4o-mini',
  temperature: 0.7,
  max_tokens: 2000,
};

// ─── Retry ────────────────────────────────────────────────────
async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  baseDelay = 1000
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt < maxRetries - 1) {
        const delay = baseDelay * Math.pow(2, attempt);
        console.warn([AI Retry] Attempt  failed, retrying in ms..., error);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }
  throw lastError;
}

// ─── Non-streaming ────────────────────────────────────────────
export async function createChatCompletion(
  messages: ChatMessage[],
  options?: ChatOptions
): Promise<{ content: string; usage?: { prompt: number; completion: number; total: number } }> {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  const result = await withRetry(async () => {
    return openai.chat.completions.create({
      model: opts.model!,
      messages,
      temperature: opts.temperature,
      max_tokens: opts.max_tokens,
      top_p: opts.top_p,
      frequency_penalty: opts.frequency_penalty,
      presence_penalty: opts.presence_penalty,
    });
  });

  const content = result.choices[0]?.message?.content ?? '';
  const usage = result.usage
    ? {
        prompt: result.usage.prompt_tokens,
        completion: result.usage.completion_tokens,
        total: result.usage.total_tokens,
      }
    : undefined;

  return { content, usage };
}

// ─── Streaming ────────────────────────────────────────────────
export async function createStreamingChat(
  messages: ChatMessage[],
  onChunk: (text: string) => void,
  options?: ChatOptions
): Promise<{ content: string; usage?: { prompt: number; completion: number; total: number } }> {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  const stream = await withRetry(async () => {
    return openai.chat.completions.create({
      model: opts.model!,
      messages,
      temperature: opts.temperature,
      max_tokens: opts.max_tokens,
      top_p: opts.top_p,
      frequency_penalty: opts.frequency_penalty,
      presence_penalty: opts.presence_penalty,
      stream: true,
    });
  });

  let fullContent = '';
  for await (const chunk of stream) {
    const delta = chunk.choices[0]?.delta?.content;
    if (delta) {
      fullContent += delta;
      onChunk(delta);
    }
  }

  return { content: fullContent };
}

export { openai };
