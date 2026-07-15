'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

const Progress = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value?: number }
>(({ className, value = 0, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('relative h-2 w-full overflow-hidden rounded-full bg-[#F1F5F9]', className)}
    {...props}
  >
    <div
      className="h-full w-full flex-1 rounded-full bg-[#4F8EF7] transition-all duration-300 ease-in-out"
      style={{ transform: `translateX(-${100 - Math.min(value, 100)}%)` }}
    />
  </div>
));
Progress.displayName = 'Progress';

interface ProgressCircleProps extends React.SVGAttributes<SVGSVGElement> {
  value?: number;
  size?: number;
  strokeWidth?: number;
}

const ProgressCircle = React.forwardRef<SVGSVGElement, ProgressCircleProps>(
  ({ className, value = 0, size = 60, strokeWidth = 4, ...props }, ref) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (Math.min(value, 100) / 100) * circumference;

    return (
      <svg
        ref={ref}
        className={cn('transform -rotate-90', className)}
        width={size}
        height={size}
        {...props}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F1F5F9"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#4F8EF7"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500 ease-in-out"
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="central"
          textAnchor="middle"
          className="fill-[#334155] text-xs font-medium"
          transform="rotate(90, 0, 0)"
          style={{ transformOrigin: 'center' }}
        >
          {Math.round(value)}%
        </text>
      </svg>
    );
  }
);
ProgressCircle.displayName = 'ProgressCircle';

export { Progress, ProgressCircle };
