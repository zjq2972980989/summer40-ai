'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function ChatInput({
  onSend,
  disabled = false,
  placeholder = '告诉 AI 你今天的情况...',
}: ChatInputProps) {
  const [text, setText] = React.useState('');
  const inputRef = React.useRef<HTMLTextAreaElement>(null);

  const handleSend = React.useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText('');
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }
  }, [text, disabled, onSend]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const handleInput = React.useCallback(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = ${inputRef.current.scrollHeight}px;
    }
  }, []);

  return (
    <div
      className={cn(
        'flex items-end gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3',
        'shadow-sm transition-shadow duration-200 focus-within:border-[#4F8EF7] focus-within:shadow-[0_0_0_3px_rgba(79,142,247,0.1)]'
      )}
    >
      <textarea
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        placeholder={placeholder}
        disabled={disabled}
        rows={1}
        className={cn(
          'flex-1 resize-none bg-transparent text-sm text-[#334155] outline-none',
          'placeholder:text-[#94A3B8] disabled:cursor-not-allowed disabled:opacity-50',
          'scrollbar-thin scrollbar-thumb-[#E2E8F0]'
        )}
      />
      <button
        onClick={handleSend}
        disabled={disabled || !text.trim()}
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200',
          text.trim() && !disabled
            ? 'bg-[#4F8EF7] text-white shadow-sm hover:bg-[#3d7ae0] active:bg-[#3468c7]'
            : 'bg-[#F1F5F9] text-[#94A3B8]'
        )}
        aria-label="发送"
      >
        {disabled ? (
          <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        ) : (
          <Send className="size-4" />
        )}
      </button>
    </div>
  );
}
