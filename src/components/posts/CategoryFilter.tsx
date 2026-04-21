'use client';

import { cn } from '@/lib/utils';
import { CATEGORIES } from '@/lib/constants';

interface CategoryFilterProps {
  selected: string;
  onChange: (category: string) => void;
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onChange('all')}
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors',
          selected === 'all'
            ? 'bg-primary text-white'
            : 'bg-card text-text-secondary hover:bg-elevated'
        )}
      >
        <span>🔥</span>
        <span>All</span>
      </button>

      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          onClick={() => onChange(category.id)}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors',
            selected === category.id
              ? 'bg-primary text-white'
              : 'bg-card text-text-secondary hover:bg-elevated'
          )}
        >
          <span>{category.icon}</span>
          <span>{category.name}</span>
        </button>
      ))}
    </div>
  );
}
