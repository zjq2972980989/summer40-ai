'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Clock, Dumbbell, Target, TrendingUp } from 'lucide-react';

type Dimension = 'study' | 'workout' | 'completion';
type Range = 'week' | 'month';

interface TrendDataPoint {
  date: string;
  study?: number;
  workout?: number;
  completion?: number;
}

interface TrendChartProps {
  data: TrendDataPoint[];
  className?: string;
}

const DIMENSION_CONFIG: Record<Dimension, { label: string; color: string; icon: React.ReactNode }> = {
  study: { label: '学习时长', color: '#4F8EF7', icon: <Clock className='size-3.5' /> },
  workout: { label: '健身时长', color: '#5FD3B3', icon: <Dumbbell className='size-3.5' /> },
  completion: { label: '完成率', color: '#F59E0B', icon: <Target className='size-3.5' /> },
};

const RANGE_CONFIG: Record<Range, { label: string }> = {
  week: { label: '本周' },
  month: { label: '本月' },
};

export function TrendChart({ data, className }: TrendChartProps) {
  const [dimension, setDimension] = React.useState<Dimension>('study');
  const [range, setRange] = React.useState<Range>('week');

  const filteredData = React.useMemo(() => {
    const now = new Date();
    let start: Date;
    let end: Date;

    if (range === 'week') {
      start = startOfWeek(now, { weekStartsOn: 1 });
      end = endOfWeek(now, { weekStartsOn: 1 });
    } else {
      start = startOfMonth(now);
      end = endOfMonth(now);
    }

    return data.filter((d) => {
      const date = new Date(d.date);
      return date >= start && date <= end;
    });
  }, [data, range]);

  const config = DIMENSION_CONFIG[dimension];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className='rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-lg'>
        <p className='text-xs text-[#64748B] mb-1'>
          {format(new Date(label), 'M月d日 EEEE', { locale: zhCN })}
        </p>
        <p className='text-sm font-semibold text-[#0F172A]' style={{ color: config.color }}>
          {config.label}: {payload[0].value}
          {dimension === 'completion' ? '%' : 'h'}
        </p>
      </div>
    );
  };

  return (
    <div className={cn('rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm', className)}>
      {/* Header */}
      <div className='flex items-center justify-between mb-4'>
        <div className='flex items-center gap-2'>
          <TrendingUp className='size-4 text-[#4F8EF7]' />
          <h3 className='text-sm font-semibold text-[#0F172A]'>趋势</h3>
        </div>

        {/* Range toggle */}
        <div className='flex rounded-lg border border-[#E2E8F0] p-0.5'>
          {(Object.entries(RANGE_CONFIG) as [Range, typeof RANGE_CONFIG[Range]][]).map(
            ([key, cfg]) => (
              <button
                key={key}
                onClick={() => setRange(key)}
                className={cn(
                  'rounded-md px-3 py-1 text-xs font-medium transition-colors',
                  range === key
                    ? 'bg-[#4F8EF7] text-white'
                    : 'text-[#64748B] hover:text-[#334155]'
                )}
              >
                {cfg.label}
              </button>
            )
          )}
        </div>
      </div>

      {/* Chart */}
      <div className='h-52'>
        <ResponsiveContainer width='100%' height='100%'>
          <LineChart
            data={filteredData}
            margin={{ top: 5, right: 5, bottom: 5, left: -20 }}
          >
            <CartesianGrid strokeDasharray='3 3' stroke='#F1F5F9' vertical={false} />
            <XAxis
              dataKey='date'
              tick={{ fontSize: 10, fill: '#94A3B8' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => format(new Date(val), 'd')}
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#94A3B8' }}
              tickLine={false}
              axisLine={false}
              domain={dimension === 'completion' ? [0, 100] : [0, 'auto']}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#E2E8F0', strokeDasharray: '3 3' }} />
            {dimension === 'completion' && (
              <Legend
                verticalAlign='top'
                height={24}
                formatter={(value) => (
                  <span className='text-xs text-[#64748B]'>{value}</span>
                )}
              />
            )}
            <Line
              type='monotone'
              dataKey={dimension}
              stroke={config.color}
              strokeWidth={2.5}
              dot={{ r: 3, fill: config.color, strokeWidth: 0 }}
              activeDot={{
                r: 5,
                fill: config.color,
                stroke: '#fff',
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Dimension selector */}
      <div className='flex gap-2 mt-4'>
        {(Object.entries(DIMENSION_CONFIG) as [Dimension, typeof DIMENSION_CONFIG[Dimension]][]).map(
          ([key, cfg]) => (
            <button
              key={key}
              onClick={() => setDimension(key)}
              className={cn(
                'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
                dimension === key
                  ? 'bg-[#F8FAFC] shadow-sm'
                  : 'text-[#94A3B8] hover:text-[#64748B]'
              )}
              style={
                dimension === key
                  ? { backgroundColor: ${cfg.color}10, color: cfg.color }
                  : undefined
              }
            >
              {cfg.icon}
              {cfg.label}
            </button>
          )
        )}
      </div>
    </div>
  );
}
