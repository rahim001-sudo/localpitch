'use client';

import Link from 'next/link';
import { MapPin, Clock, MessageCircle, ExternalLink } from 'lucide-react';
import { Post } from '@/types';
import Tag from '@/components/ui/Tag';
import Avatar from '@/components/ui/Avatar';
import { formatTimeAgo, getUrgencyLabel, cn } from '@/lib/utils';
import { CATEGORIES } from '@/lib/constants';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const category = CATEGORIES.find(c => c.id === post.category);

  return (
    <Link href={`/post/${post.id}`}>
      <article className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
        <div className="flex gap-4">
          {/* Image */}
          {post.image ? (
            <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-elevated">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-20 h-20 flex-shrink-0 rounded-lg bg-elevated flex items-center justify-center text-3xl">
              {category?.icon || '📦'}
            </div>
          )}

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-text-primary line-clamp-2 mb-1">
              {post.title}
            </h3>

            <p className="text-sm text-text-secondary line-clamp-2 mb-2">
              {post.description}
            </p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {post.area}
              </span>
              <span className={cn(
                'flex items-center gap-1',
                post.urgency === 'today' && 'text-urgent'
              )}>
                {getUrgencyLabel(post.urgency)}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-3 h-3" />
                {post.pitchCount} pitches
              </span>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-3">
          {post.tags.slice(0, 4).map((tag) => (
            <Tag key={tag} variant="default">
              #{tag}
            </Tag>
          ))}
          {post.tags.length > 4 && (
            <Tag variant="category">+{post.tags.length - 4}</Tag>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            {post.user && (
              <>
                <Avatar avatarId={post.user.avatar} size="sm" />
                <span className="text-sm text-text-secondary">
                  {post.user.username}
                </span>
              </>
            )}
          </div>
          <span className="text-xs text-text-muted">
            {formatTimeAgo(post.createdAt)}
          </span>
        </div>

        {/* Link indicator */}
        {post.link && (
          <div className="flex items-center gap-1 mt-2 text-xs text-primary">
            <ExternalLink className="w-3 h-3" />
            <span>Has product link</span>
          </div>
        )}
      </article>
    </Link>
  );
}
