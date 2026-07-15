'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Droplets, Plus } from 'lucide-react';

interface WaterTrackerProps {
  current: number;
  target: number;
  onAdd: () => void;
  className?: string;
}

const CUP_SIZE_ML = 250;

export function WaterTracker({
  current,
  target,
  onAdd,
  className,
}: WaterTrackerProps) {
  const progress = Math.min((current / target) * 100, 100);
  const remaining = Math.max(target - current, 0);
  const totalMl = current * CUP_SIZE_ML;

  // Inject shimmer keyframes
  React.useEffect(() => {
    const styleId = 'water-tracker-shimmer';
    if (document.getElementById(styleId)) return;
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = 
      @keyframes wt-shimmer {
        100% { transform: translateX(100%); }
      }
    ;
    document.head.appendChild(style);
    return () => {
      const el = document.getElementById(styleId);
      if (el) el.remove();
    };
  }, []);

  // Generate cups grid
  const cups = React.useMemo(() => {
    const filled = Math.min(current, target);
    return Array.from({ length: target }, (_, i) => i < filled);
  }, [current, target]);

  return (
    <div
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm',
        className
      )}
    >
      {/* Header */}
      <div className='flex items-center justify-between mb-4'>
        <div className='flex items-center gap-2'>
          <div className='flex size-9 items-center justify-center rounded-lg bg-[#4F8EF7]/10 text-[#4F8EF7]'>
            <Droplets className='size-4' />
          </div>
          <div>
            <h3 className='text-sm font-semibold text-[#0F172A]'>喝水追踪</h3>
            <p className='text-[10px] text-[#64748B]'>
              已喝 {totalMl}ml · 还需 {remaining * CUP_SIZE_ML}ml
            </p>
          </div>
        </div>

        <button
          onClick={onAdd}
          disabled={current >= target}
          className={cn(
            'flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium transition-all',
            current < target
              ? 'bg-[#4F8EF7] text-white shadow-sm hover:bg-[#3d7ae0] active:bg-[#3468c7]'
              : 'bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed'
          )}
        >
          <Plus className='size-3.5' />
          加一杯
        </button>
      </div>

      {/* Progress bar */}
      <div className='relative mb-4 h-2.5 overflow-hidden rounded-full bg-[#F1F5F9]'>
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out',
            progress >= 100
              ? 'bg-[#5FD3B3]'
              : 'bg-gradient-to-r from-[#4F8EF7] to-[#5FD3B3]'
          )}
          style={{ width: ${progress}% }}
        />
        <div
          className='absolute inset-0 rounded-full opacity-20 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)]'
          style={{ transform: 'translateX(-100%)', animation: 'wt-shimmer 2s infinite' }}
        />
      </div>

      {/* Progress text */}
      <div className='flex items-center justify-between mb-4'>
        <span className='text-xs text-[#64748B]'>
          {current} / {target} 杯
        </span>
        <span
          className={cn(
            'text-xs font-medium',
            progress >= 100 ? 'text-[#5FD3B3]' : 'text-[#4F8EF7]'
          )}
        >
          {Math.round(progress)}%
        </span>
      </div>

      {/* Cups grid */}
      <div className='grid grid-cols-8 gap-1.5'>
        {cups.map((filled, idx) => (
          <div
            key={idx}
            className={cn(
              'flex aspect-square items-center justify-center rounded-lg text-[10px] font-medium transition-all duration-300',
              filled
                ? 'bg-[#4F8EF7] text-white shadow-sm'
                : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8]'
            )}
          >
            <Droplets className={cn('size-3', filled ? '' : 'opacity-40')} />
          </div>
        ))}
      </div>
    </div>
  );
}
