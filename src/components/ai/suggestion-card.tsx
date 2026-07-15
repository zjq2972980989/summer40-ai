'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { X, Sparkles } from 'lucide-react';

export interface Suggestion {
  id: string;
  icon?: React.ReactNode;
  title: string;
  description: string;
}

export interface SuggestionCardProps {
  suggestion: Suggestion;
  onApply: (suggestion: Suggestion) => void;
  onDismiss: (id: string) => void;
  className?: string;
}

export function SuggestionCard({
  suggestion,
  onApply,
  onDismiss,
  className,
}: SuggestionCardProps) {
  const [dismissing, setDismissing] = React.useState(false);
  const [swipeOffset, setSwipeOffset] = React.useState(0);
  const touchStartRef = React.useRef<number | null>(null);

  const handleDismiss = React.useCallback(() => {
    setDismissing(true);
    setTimeout(() => onDismiss(suggestion.id), 250);
  }, [suggestion.id, onDismiss]);

  const handleTouchStart = React.useCallback((e: React.TouchEvent) => {
    touchStartRef.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = React.useCallback((e: React.TouchEvent) => {
    if (touchStartRef.current === null) return;
    const diff = e.touches[0].clientX - touchStartRef.current;
    if (diff < 0) {
      setSwipeOffset(Math.max(diff, -200));
    }
  }, []);

  const handleTouchEnd = React.useCallback(() => {
    touchStartRef.current = null;
    if (swipeOffset < -80) {
      handleDismiss();
    } else {
      setSwipeOffset(0);
    }
  }, [swipeOffset, handleDismiss]);

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-sm transition-all duration-250',
        dismissing && 'opacity-0 -translate-x-full',
        className
      )}
      style={{
        transform: swipeOffset
          ? 	ranslateX(px)
          : undefined,
        transition: swipeOffset ? 'none' : undefined,
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Dismiss hint */}
      <div className="absolute inset-y-0 right-0 flex items-center justify-center bg-[#EF4444] px-6 text-white text-xs font-medium rounded-r-xl">
        关闭
      </div>

      <div className="relative flex items-start gap-3 p-4">
        {/* Icon */}
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#4F8EF7]/10 text-[#4F8EF7]">
          {suggestion.icon ?? <Sparkles className="size-5" />}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-[#0F172A]">
            {suggestion.title}
          </h4>
          <p className="mt-0.5 text-xs text-[#64748B] line-clamp-2">
            {suggestion.description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onApply(suggestion)}
            className="rounded-lg bg-[#4F8EF7] px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#3d7ae0] active:bg-[#3468c7]"
          >
            应用
          </button>
          <button
            onClick={handleDismiss}
            className="flex size-7 items-center justify-center rounded-lg text-[#94A3B8] transition-colors hover:bg-[#F1F5F9] hover:text-[#64748B]"
            aria-label="关闭建议"
          >
            <X className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
