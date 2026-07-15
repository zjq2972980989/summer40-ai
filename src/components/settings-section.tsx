'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

interface SettingsItem {
  id: string;
  icon?: React.ReactNode;
  label: string;
  description?: string;
  right?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  destructive?: boolean;
}

interface SettingsSectionProps {
  title: string;
  items: SettingsItem[];
  className?: string;
}

export function SettingsSection({
  title,
  items,
  className,
}: SettingsSectionProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {/* Section title */}
      <h3 className="px-1 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
        {title}
      </h3>

      {/* Items container */}
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
        {items.map((item, idx) => (
          <button
            key={item.id}
            onClick={item.onClick}
            disabled={!item.onClick && !item.href}
            className={cn(
              'flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors',
              'hover:bg-[#F8FAFC] active:bg-[#F1F5F9]',
              'disabled:cursor-default',
              idx < items.length - 1 && 'border-b border-[#F1F5F9]'
            )}
          >
            {/* Icon */}
            {item.icon && (
              <div
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-xl',
                  item.destructive
                    ? 'bg-[#EF4444]/10 text-[#EF4444]'
                    : 'bg-[#F8FAFC] text-[#4F8EF7]'
                )}
              >
                {item.icon}
              </div>
            )}

            {/* Label & description */}
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  'text-sm font-medium',
                  item.destructive ? 'text-[#EF4444]' : 'text-[#0F172A]'
                )}
              >
                {item.label}
              </p>
              {item.description && (
                <p className="mt-0.5 text-xs text-[#64748B] truncate">
                  {item.description}
                </p>
              )}
            </div>

            {/* Right element */}
            <div className="flex items-center shrink-0">
              {item.right ?? (
                (item.onClick || item.href) && (
                  <ChevronRight className="size-4 text-[#94A3B8]" />
                )
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// --- Settings Row (for use outside a section) ---

interface SettingsRowProps {
  icon?: React.ReactNode;
  label: string;
  description?: string;
  right?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function SettingsRow({
  icon,
  label,
  description,
  right,
  onClick,
  className,
}: SettingsRowProps) {
  return (
    <button
      onClick={onClick}
      disabled={!onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-colors',
        'hover:bg-[#F8FAFC] active:bg-[#F1F5F9]',
        'disabled:cursor-default',
        className
      )}
    >
      {icon && (
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFC] text-[#4F8EF7]">
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[#0F172A]">{label}</p>
        {description && (
          <p className="mt-0.5 text-xs text-[#64748B] truncate">
            {description}
          </p>
        )}
      </div>
      <div className="flex items-center shrink-0">
        {right ?? (onClick && <ChevronRight className="size-4 text-[#94A3B8]" />)}
      </div>
    </button>
  );
}
