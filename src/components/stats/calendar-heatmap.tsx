'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { format, subDays } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Info } from 'lucide-react';

export interface HeatmapDay {
  date: string; // YYYY-MM-DD
  value: number; // 0-100
  label?: string;
}

interface CalendarHeatmapProps {
  data: HeatmapDay[];
  days?: number;
  onDayClick?: (day: HeatmapDay) => void;
  className?: string;
}

function getColorClass(value: number): string {
  if (value <= 0) return 'bg-[#F1F5F9]';
  if (value <= 25) return 'bg-[#4F8EF7]/20';
  if (value <= 50) return 'bg-[#4F8EF7]/40';
  if (value <= 75) return 'bg-[#4F8EF7]/65';
  return 'bg-[#4F8EF7]';
}

export function CalendarHeatmap({
  data,
  days = 30,
  onDayClick,
  className,
}: CalendarHeatmapProps) {
  const [tooltipDay, setTooltipDay] = React.useState<HeatmapDay | null>(null);
  const [tooltipPos, setTooltipPos] = React.useState({ x: 0, y: 0 });

  // Generate last N days
  const today = new Date();
  const calendarDays = React.useMemo(() => {
    return Array.from({ length: days }, (_, i) => {
      const date = subDays(today, days - 1 - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const found = data.find((d) => d.date === dateStr);
      return {
        date: dateStr,
        value: found?.value ?? 0,
        label: found?.label,
      };
    });
  }, [data, days, today]);

  const handleMouseEnter = React.useCallback(
    (day: HeatmapDay, e: React.MouseEvent) => {
      setTooltipDay(day);
      setTooltipPos({ x: e.clientX, y: e.clientY });
    },
    []
  );

  const handleMouseLeave = React.useCallback(() => {
    setTooltipDay(null);
  }, []);

  const weekLabels = ['一', '二', '三', '四', '五', '六', '日'];

  return (
    <div className={cn('space-y-2', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#0F172A]">
          近 {days} 天打卡
        </h3>
        <div className="flex items-center gap-1.5 text-[10px] text-[#94A3B8]">
          <span>少</span>
          {[
            'bg-[#F1F5F9]',
            'bg-[#4F8EF7]/20',
            'bg-[#4F8EF7]/40',
            'bg-[#4F8EF7]/65',
            'bg-[#4F8EF7]',
          ].map((color) => (
            <div key={color} className={cn('size-3 rounded-sm', color)} />
          ))}
          <span>多</span>
        </div>
      </div>

      {/* Heatmap grid */}
      <div className="overflow-x-auto">
        <div className="flex gap-1">
          {/* Week labels */}
          <div className="flex flex-col gap-1 pr-1 pt-0">
            {weekLabels.map((label, i) => (
              <div
                key={label}
                className={cn(
                  'flex size-3 items-center justify-center text-[8px] text-[#94A3B8]',
                  i >= 5 && 'text-[#E11D48]/50'
                )}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Day grid */}
          <div className="flex gap-1">
            {calendarDays.map((day) => {
              const dayOfWeek = new Date(day.date).getDay();
              return (
                <div key={day.date} className="flex flex-col gap-1">
                  <button
                    onClick={() => onDayClick?.(day)}
                    onMouseEnter={(e) => handleMouseEnter(day, e)}
                    onMouseLeave={handleMouseLeave}
                    className={cn(
                      'size-3 rounded-sm transition-transform hover:scale-125',
                      getColorClass(day.value),
                      day.value > 0 && 'cursor-pointer'
                    )}
                    aria-label={${day.date}: %}
                  />
                  {/* Weekend marker */}
                  {dayOfWeek === 0 && (
                    <div className="size-3" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {tooltipDay && (
        <div
          className="fixed z-50 rounded-lg bg-[#0F172A] px-3 py-2 text-xs text-white shadow-lg pointer-events-none"
          style={{
            left: Math.min(tooltipPos.x + 12, window.innerWidth - 160),
            top: tooltipPos.y - 48,
          }}
        >
          <p className="font-medium">
            {format(new Date(tooltipDay.date), 'M月d日', { locale: zhCN })}
          </p>
          <p className="text-[#94A3B8]">
            完成度 {tooltipDay.value}%
            {tooltipDay.label &&  · }
          </p>
        </div>
      )}
    </div>
  );
}
