'use client';

import { cn } from '@/lib/utils';

interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'active' | 'category';
  onClick?: () => void;
  removable?: boolean;
  onRemove?: () => void;
}

export default function Tag({
  children,
  variant = 'default',
  onClick,
  removable,
  onRemove
}: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm transition-colors',
        {
          'bg-tag-bg text-tag-text': variant === 'default',
          'bg-primary text-white': variant === 'active',
          'bg-elevated text-text-secondary': variant === 'category',
        },
        onClick && 'cursor-pointer hover:bg-primary hover:text-white'
      )}
      onClick={onClick}
    >
      {children}
      {removable && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="ml-1 hover:text-urgent"
        >
          &times;
        </button>
      )}
    </span>
  );
}
