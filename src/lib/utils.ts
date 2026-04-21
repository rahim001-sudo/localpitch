import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ADJECTIVES, NOUNS, AVATARS } from './constants';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateUsername(firstName?: string, lastName?: string): string {
  if (firstName && lastName) {
    const initial = firstName.charAt(0).toUpperCase();
    const lastNameCap = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();
    const number = Math.floor(Math.random() * 90) + 10;
    return `${initial}${lastNameCap}${number}`;
  }

  if (firstName) {
    const number = Math.floor(Math.random() * 90) + 10;
    return `${firstName}_${number}`;
  }

  // Fallback: generate funky name
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  const number = Math.floor(Math.random() * 90) + 10;
  return `${adj}${noun}${number}`;
}

export function getRandomAvatar(): string {
  return AVATARS[Math.floor(Math.random() * AVATARS.length)].id;
}

export function getAvatarEmoji(avatarId: string): string {
  const avatar = AVATARS.find(a => a.id === avatarId);
  return avatar?.emoji || '👤';
}

export function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);
}

export function getUrgencyColor(urgency: string): string {
  switch (urgency) {
    case 'today':
      return 'text-urgent';
    case '2-3days':
      return 'text-warning';
    default:
      return 'text-text-secondary';
  }
}

export function getUrgencyLabel(urgency: string): string {
  switch (urgency) {
    case 'today':
      return '⚡ Need Today';
    case '2-3days':
      return '📅 2-3 Days';
    case 'thisweek':
      return '🗓️ This Week';
    case 'flexible':
      return '🕐 Flexible';
    default:
      return urgency;
  }
}

export function getDeliveryLabel(delivery: string): string {
  switch (delivery) {
    case '1hour':
      return '⚡ 1 Hour';
    case 'sameday':
      return '📦 Same Day';
    case 'tomorrow':
      return '📅 Tomorrow';
    case 'pickup':
      return '🏪 Pick Up';
    default:
      return delivery;
  }
}
