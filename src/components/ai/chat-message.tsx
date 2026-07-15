'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Bot, User } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
  isTyping?: boolean;
  /** Speed in ms per character for typewriter effect */
  typewriterSpeed?: number;
}

function parseSimpleMarkdown(text: string): React.ReactNode[] {
  const lines = text.split('\n');
  const nodes: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeBlockContent = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('`')) {
      if (inCodeBlock) {
        nodes.push(
          <pre
            key={code-}
            className="my-2 overflow-x-auto rounded-lg bg-[#F1F5F9] p-3 text-xs text-[#334155]"
          >
            <code>{codeBlockContent}</code>
          </pre>
        );
        codeBlockContent = '';
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent += (codeBlockContent ? '\n' : '') + line;
      continue;
    }

    // Process inline elements
    const elements: React.ReactNode[] = [];
    let remaining = line;
    let key = 0;

    while (remaining) {
      // Bold **text**
      const boldMatch = remaining.match(/^(\*\*|__)(.+?)\1/);
      if (boldMatch) {
        elements.push(<strong key={} className="font-semibold">{boldMatch[2]}</strong>);
        remaining = remaining.slice(boldMatch[0].length);
        key++;
        continue;
      }

      // Italic *text*
      const italicMatch = remaining.match(/^(\*|_)(.+?)\1/);
      if (italicMatch) {
        elements.push(<em key={i}>{italicMatch[2]}</em>);
        remaining = remaining.slice(italicMatch[0].length);
        key++;
        continue;
      }

      // Inline code 	ext
      const codeMatch = remaining.match(/^([^]+)/);
      if (codeMatch) {
        elements.push(
          <code
            key={c}
            className="rounded bg-[#F1F5F9] px-1 py-0.5 text-xs font-mono text-[#E11D48]"
          >
            {codeMatch[1]}
          </code>
        );
        remaining = remaining.slice(codeMatch[0].length);
        key++;
        continue;
      }

      // Plain text
      const plainMatch = remaining.match(/^[^*_]+/);
      if (plainMatch) {
        elements.push(<span key={p}>{plainMatch[0]}</span>);
        remaining = remaining.slice(plainMatch[0].length);
        key++;
        continue;
      }

      // Fallback: consume one character
      elements.push(<span key={}>{remaining[0]}</span>);
      remaining = remaining.slice(1);
      key++;
    }

    nodes.push(
      <p key={line-} className={i < lines.length - 1 ? 'mb-1' : ''}>
        {elements}
      </p>
    );
  }

  return nodes;
}

export function ChatMessage({
  message,
  isTyping = false,
  typewriterSpeed = 30,
}: ChatMessageProps) {
  const [displayedLength, setDisplayedLength] = React.useState(0);
  const isUser = message.role === 'user';
  const isAssistant = message.role === 'assistant';

  // Typewriter effect for assistant messages
  React.useEffect(() => {
    if (!isAssistant || isTyping) {
      setDisplayedLength(message.content.length);
      return;
    }

    setDisplayedLength(0);
    const timer = setInterval(() => {
      setDisplayedLength((prev) => {
        if (prev >= message.content.length) {
          clearInterval(timer);
          return message.content.length;
        }
        return prev + 1;
      });
    }, typewriterSpeed);

    return () => clearInterval(timer);
  }, [message.content, isAssistant, isTyping, typewriterSpeed]);

  const displayText = isAssistant
    ? message.content.slice(0, displayedLength)
    : message.content;
  const isComplete = displayedLength >= message.content.length;

  return (
    <div
      className={cn(
        'flex w-full gap-3',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-2xl',
          isUser
            ? 'bg-[#4F8EF7]/10 text-[#4F8EF7]'
            : 'bg-[#F1F5F9] text-[#64748B]'
        )}
      >
        {isUser ? <User className="size-4" /> : <Bot className="size-4" />}
      </div>

      {/* Message bubble */}
      <div className={cn('flex max-w-[80%] flex-col gap-1', isUser ? 'items-end' : 'items-start')}>
        <div
          className={cn(
            'rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
            isUser
              ? 'bg-[#4F8EF7] text-white rounded-tr-md'
              : 'bg-[#F1F5F9] text-[#334155] rounded-tl-md'
          )}
        >
          {isAssistant && displayedLength === 0 && isTyping ? (
            <span className="inline-flex gap-1">
              <span className="size-1.5 animate-bounce rounded-full bg-[#64748B]" style={{ animationDelay: '0ms' }} />
              <span className="size-1.5 animate-bounce rounded-full bg-[#64748B]" style={{ animationDelay: '150ms' }} />
              <span className="size-1.5 animate-bounce rounded-full bg-[#64748B]" style={{ animationDelay: '300ms' }} />
            </span>
          ) : (
            <>
              {parseSimpleMarkdown(displayText)}
              {isAssistant && !isComplete && (
                <span className="ml-0.5 inline-block size-[3px] animate-pulse bg-current align-middle" />
              )}
            </>
          )}
        </div>

        {/* Timestamp */}
        <span
          className={cn(
            'text-[10px] text-[#94A3B8]',
            isUser ? 'text-right' : 'text-left'
          )}
        >
          {format(new Date(message.timestamp), 'HH:mm', { locale: zhCN })}
        </span>
      </div>
    </div>
  );
}
