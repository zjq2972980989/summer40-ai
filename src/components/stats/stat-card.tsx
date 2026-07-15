'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  trend?: 'up' | 'down';
  trendValue?: string;
  className?: string;
}

export function StatCard({
  icon,
  value,
  label,
  trend,
  trendValue,
  className,
}: StatCardProps) {
  const isUp = trend === 'up';

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md',
        className
      )}
    >
      {/* Top accent bar */}
      <div
        className={cn(
          'absolute inset-x-0 top-0 h-0.5',
          isUp ? 'bg-[#5FD3B3]' : trend === 'down' ? 'bg-[#EF4444]' : 'bg-[#4F8EF7]'
        )}
      />

      <div className="flex items-start justify-between">
        {/* Icon */}
        <div className="flex size-11 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#4F8EF7] group-hover:bg-[#4F8EF7]/10 transition-colors">
          {icon}
        </div>

        {/* Trend arrow */}
        {trend && (
          <div
            className={cn(
              'flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-medium',
              isUp
                ? 'bg-[#5FD3B3]/10 text-[#5FD3B3]'
                : 'bg-[#EF4444]/10 text-[#EF4444]'
            )}
          >
            {isUp ? (
              <TrendingUp className="size-3" />
            ) : (
              <TrendingDown className="size-3" />
            )}
            {trendValue}
          </div>
        )}
      </div>

      {/* Value and label */}
      <div className="mt-4">
        <p className="text-2xl font-bold text-[#0F172A] tracking-tight">
          {value}
        </p>
        <p className="mt-0.5 text-xs text-[#64748B]">{label}</p>
      </div>
    </div>
  );
}
