'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default:
          'bg-[#4F8EF7]/10 text-[#4F8EF7] border border-transparent',
        secondary:
          'bg-[#F1F5F9] text-[#64748B] border border-transparent',
        outline:
          'text-[#64748B] border border-[#E2E8F0]',
        success:
          'bg-[#5FD3B3]/10 text-[#0D9488] border border-transparent',
        warning:
          'bg-[#F59E0B]/10 text-[#D97706] border border-transparent',
        destructive:
          'bg-[#EF4444]/10 text-[#DC2626] border border-transparent',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = ({ className, variant, ...props }: BadgeProps) => {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
};

export { Badge, badgeVariants };
