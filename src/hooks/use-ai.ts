'use client';

import { useState, useCallback } from 'react';
import { getAISuggestion, generateDailyPlan } from '@/lib/ai/planner';
import { saveAIMessage, getAIMessages } from '@/lib/supabase/queries';

export interface AIMessage {
  id?: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt?: string;
}

export function useAI(userId: string, sessionId?: string) {
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMessages = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    const { data, error } = await getAIMessages(userId, sessionId);
    if (error) {
      setError(error.message);
    } else if (data) {
      setMessages(
        data.map((m: any) => ({
          id: m.id,
          role: m.role,
          content: m.content,
          createdAt: m.created_at,
        }))
      );
    }
    setIsLoading(false);
  }, [userId, sessionId]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!userId || !content.trim()) return;

      const userMessage: AIMessage = { role: 'user', content };
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      setError(null);

      // Save user message
      await saveAIMessage({
        user_id: userId,
        role: 'user',
        content,
        session_id: sessionId,
      });

      try {
        const { data, error } = await getAISuggestion(userId, content);

        if (error) {
          setError(error);
          setIsLoading(false);
          return;
        }

        const assistantMessage: AIMessage = {
          role: 'assistant',
          content: data ?? '',
        };
        setMessages((prev) => [...prev, assistantMessage]);

        // Save assistant message
        if (data) {
          await saveAIMessage({
            user_id: userId,
            role: 'assistant',
            content: data,
            session_id: sessionId,
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to get AI response');
      }

      setIsLoading(false);
    },
    [userId, sessionId]
  );

  const generatePlan = useCallback(
    async (date: string, context?: { energyLevel?: number; goals?: string }) => {
      setIsLoading(true);
      setError(null);

      const { error } = await generateDailyPlan(userId, date, context ?? {});
      if (error) setError(error);
      setIsLoading(false);
    },
    [userId]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    loadMessages,
    generatePlan,
    clearMessages,
  };
}
