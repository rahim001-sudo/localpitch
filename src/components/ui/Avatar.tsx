'use client';

import { cn, getAvatarEmoji } from '@/lib/utils';

interface AvatarProps {
  avatarId: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Avatar({ avatarId, size = 'md', className }: AvatarProps) {
  const emoji = getAvatarEmoji(avatarId);

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full bg-elevated',
        {
          'w-8 h-8 text-lg': size === 'sm',
          'w-10 h-10 text-xl': size === 'md',
          'w-14 h-14 text-3xl': size === 'lg',
        },
        className
      )}
    >
      {emoji}
    </div>
  );
}
