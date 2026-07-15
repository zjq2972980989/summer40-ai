'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { ProgressCircle } from '@/components/ui/progress';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import {
  CalendarDays,
  Clock,
  Dumbbell,
  Lightbulb,
  Sparkles,
} from 'lucide-react';

interface DailySummaryProps {
  date: Date;
  completionRate: number;
  studyHours: number;
  workoutDone: boolean;
  aiComment: string;
  tomorrowSuggestion: string;
  className?: string;
}

export function DailySummary({
  date,
  completionRate,
  studyHours,
  workoutDone,
  aiComment,
  tomorrowSuggestion,
  className,
}: DailySummaryProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white shadow-sm',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#F1F5F9] px-5 py-4">
        <div className="flex items-center gap-2 text-sm text-[#64748B]">
          <CalendarDays className="size-4" />
          <span>
            {format(new Date(date), 'M月d日 EEEE', { locale: zhCN })}
          </span>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Completion rate ring */}
        <div className="flex flex-col items-center gap-2">
          <ProgressCircle value={completionRate} size={100} strokeWidth={6} />
          <p className="text-xs text-[#64748B]">今日完成率</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 rounded-xl bg-[#F8FAFC] p-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-[#4F8EF7]/10 text-[#4F8EF7]">
              <Clock className="size-4" />
            </div>
            <div>
              <p className="text-lg font-semibold text-[#0F172A]">
                {studyHours.toFixed(1)}
              </p>
              <p className="text-[10px] text-[#64748B]">学习时长 (h)</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-[#F8FAFC] p-3">
            <div
              className={cn(
                'flex size-9 items-center justify-center rounded-lg',
                workoutDone
                  ? 'bg-[#5FD3B3]/10 text-[#5FD3B3]'
                  : 'bg-[#F1F5F9] text-[#94A3B8]'
              )}
            >
              <Dumbbell className="size-4" />
            </div>
            <div>
              <p
                className={cn(
                  'text-lg font-semibold',
                  workoutDone ? 'text-[#0F172A]' : 'text-[#94A3B8]'
                )}
              >
                {workoutDone ? '已完成' : '未完成'}
              </p>
              <p className="text-[10px] text-[#64748B]">今日健身</p>
            </div>
          </div>
        </div>

        {/* AI Comment */}
        <div className="rounded-xl bg-[#4F8EF7]/5 p-4">
          <div className="flex items-start gap-2">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-[#4F8EF7]" />
            <div>
              <p className="text-xs font-medium text-[#4F8EF7] mb-1">AI 评语</p>
              <p className="text-sm text-[#334155] leading-relaxed">
                {aiComment}
              </p>
            </div>
          </div>
        </div>

        {/* Tomorrow suggestion */}
        <div className="rounded-xl border border-[#E2E8F0] p-4">
          <div className="flex items-start gap-2">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-[#5FD3B3]" />
            <div>
              <p className="text-xs font-medium text-[#5FD3B3] mb-1">
                明日建议
              </p>
              <p className="text-sm text-[#334155] leading-relaxed">
                {tomorrowSuggestion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
