'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { CheckCheck, Plus } from 'lucide-react';

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface FoodItem {
  name: string;
  calories: number;
}

export interface Meal {
  type: MealType;
  foods: FoodItem[];
  calories: number;
  checked: boolean;
}

interface MealCardProps {
  meal: Meal;
  onToggle: () => void;
  onAddFood: () => void;
  className?: string;
}

const MEAL_CONFIG: Record<MealType, { label: string; emoji: string; color: string; bgColor: string }> = {
  breakfast: {
    label: '早餐',
    emoji: '🌅',
    color: 'text-[#F59E0B]',
    bgColor: 'bg-[#F59E0B]/10',
  },
  lunch: {
    label: '午餐',
    emoji: '☀️',
    color: 'text-[#4F8EF7]',
    bgColor: 'bg-[#4F8EF7]/10',
  },
  dinner: {
    label: '晚餐',
    emoji: '🌙',
    color: 'text-[#8B5CF6]',
    bgColor: 'bg-[#8B5CF6]/10',
  },
  snack: {
    label: '加餐',
    emoji: '🍪',
    color: 'text-[#5FD3B3]',
    bgColor: 'bg-[#5FD3B3]/10',
  },
};

export function MealCard({
  meal,
  onToggle,
  onAddFood,
  className,
}: MealCardProps) {
  const config = MEAL_CONFIG[meal.type];

  return (
    <div
      className={cn(
        'rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-all duration-200',
        meal.checked && 'opacity-70',
        className
      )}
    >
      <div className="flex items-start justify-between">
        {/* Left: header */}
        <div className="flex items-center gap-3">
          {/* Type icon */}
          <div
            className={cn(
              'flex size-11 items-center justify-center rounded-xl text-lg',
              config.bgColor
            )}
          >
            {config.emoji}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold text-[#0F172A]">
                {config.label}
              </h4>
              {meal.checked && (
                <CheckCheck className="size-3.5 text-[#5FD3B3]" />
              )}
            </div>
            <p className="mt-0.5 text-xs text-[#64748B]">
              {meal.foods.length > 0
                ? ${meal.foods.length} 种食物 ·  kcal
                : '尚未添加食物'}
            </p>
          </div>
        </div>

        {/* Right: check toggle */}
        <button
          onClick={onToggle}
          className={cn(
            'flex size-7 items-center justify-center rounded-lg border transition-colors',
            meal.checked
              ? 'border-[#5FD3B3] bg-[#5FD3B3] text-white'
              : 'border-[#E2E8F0] text-[#94A3B8] hover:border-[#4F8EF7] hover:text-[#4F8EF7]'
          )}
          aria-label={meal.checked ? '取消打卡' : '打卡'}
        >
          <CheckCheck className="size-3.5" />
        </button>
      </div>

      {/* Food list */}
      {meal.foods.length > 0 && (
        <div className="mt-3 space-y-1.5 border-t border-[#F1F5F9] pt-3">
          {meal.foods.map((food, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between text-xs"
            >
              <span className="text-[#334155]">{food.name}</span>
              <span className="text-[#94A3B8]">{food.calories} kcal</span>
            </div>
          ))}
        </div>
      )}

      {/* Add food button */}
      <button
        onClick={onAddFood}
        className={cn(
          'mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#E2E8F0] py-2 text-xs text-[#94A3B8] transition-colors',
          'hover:border-[#4F8EF7] hover:text-[#4F8EF7] hover:bg-[#4F8EF7]/5'
        )}
      >
        <Plus className="size-3.5" />
        添加食物
      </button>
    </div>
  );
}
