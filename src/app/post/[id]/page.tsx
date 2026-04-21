'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, MapPin, Clock, ExternalLink, Phone, MessageCircle, Share2 } from 'lucide-react';
import { DUMMY_POSTS, getPitchesForPost } from '@/data/dummy';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import Tag from '@/components/ui/Tag';
import { formatTimeAgo, formatPrice, getUrgencyLabel, getDeliveryLabel } from '@/lib/utils';
import { CATEGORIES } from '@/lib/constants';

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default function PostDetailPage({ params }: PostPageProps) {
  const { id } = use(params);
  const post = DUMMY_POSTS.find(p => p.id === id);
  const pitches = getPitchesForPost(id);
  const category = CATEGORIES.find(c => c.id === post?.category);

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <h1 className="text-xl font-semibold text-text-primary mb-2">Post not found</h1>
          <Link href="/">
            <Button>Go back home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-text-primary">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>
          <button className="p-2 hover:bg-card rounded-lg transition-colors">
            <Share2 className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {/* Post Image */}
        {post.image ? (
          <div className="w-full aspect-video rounded-xl overflow-hidden bg-card mb-6">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-full aspect-video rounded-xl bg-card flex items-center justify-center mb-6">
            <span className="text-8xl">{category?.icon || '📦'}</span>
          </div>
        )}

        {/* Post Title & Description */}
        <h1 className="text-2xl font-bold text-text-primary mb-3">{post.title}</h1>
        <p className="text-text-secondary mb-4 leading-relaxed">{post.description}</p>

        {/* Product Link */}
        {post.link && (
          <a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary hover:text-primary-light mb-4"
          >
            <ExternalLink className="w-4 h-4" />
            <span className="underline">View product link</span>
          </a>
        )}

        {/* Meta Info */}
        <div className="flex flex-wrap gap-4 mb-4 text-sm">
          <span className="flex items-center gap-2 text-text-secondary">
            <MapPin className="w-4 h-4" />
            {post.area}, {post.city}
          </span>
          <span className={`flex items-center gap-2 ${post.urgency === 'today' ? 'text-urgent' : 'text-text-secondary'}`}>
            <Clock className="w-4 h-4" />
            {getUrgencyLabel(post.urgency)}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.map((tag) => (
            <Tag key={tag}>#{tag}</Tag>
          ))}
        </div>

        {/* Posted By */}
        <div className="flex items-center justify-between py-4 border-t border-b border-border mb-6">
          <div className="flex items-center gap-3">
            {post.user && (
              <>
                <Avatar avatarId={post.user.avatar} size="md" />
                <div>
                  <p className="font-medium text-text-primary">{post.user.username}</p>
                  <p className="text-sm text-text-muted">{formatTimeAgo(post.createdAt)}</p>
                </div>
              </>
            )}
          </div>
          <span className={`px-3 py-1 rounded-full text-sm ${
            post.status === 'active' ? 'bg-success/20 text-success' :
            post.status === 'solved' ? 'bg-primary/20 text-primary' :
            'bg-tag-bg text-text-muted'
          }`}>
            {post.status === 'active' ? '🟢 Active' :
             post.status === 'solved' ? '✅ Solved' : 'Expired'}
          </span>
        </div>

        {/* Pitches Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Pitches ({pitches.length})
            </h2>
          </div>

          {pitches.length > 0 ? (
            <div className="space-y-4">
              {pitches.map((pitch) => (
                <div
                  key={pitch.id}
                  className="bg-card border border-border rounded-xl p-4"
                >
                  {/* Pitch Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {pitch.user && (
                        <>
                          <Avatar avatarId={pitch.user.avatar} size="sm" />
                          <div>
                            <p className="font-medium text-text-primary flex items-center gap-2">
                              {pitch.user.username}
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                pitch.isSeller
                                  ? 'bg-success/20 text-success'
                                  : 'bg-primary/20 text-primary'
                              }`}>
                                {pitch.isSeller ? '🏪 Seller' : '💡 Helper'}
                              </span>
                            </p>
                            <p className="text-xs text-text-muted">{formatTimeAgo(pitch.createdAt)}</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Price & Delivery */}
                  <div className="flex flex-wrap gap-4 mb-3">
                    <div className="bg-elevated px-4 py-2 rounded-lg">
                      <p className="text-xs text-text-muted">Price</p>
                      <p className="text-xl font-bold text-success">{formatPrice(pitch.price)}</p>
                    </div>
                    <div className="bg-elevated px-4 py-2 rounded-lg">
                      <p className="text-xs text-text-muted">Delivery</p>
                      <p className="text-lg font-semibold text-text-primary">{getDeliveryLabel(pitch.deliveryTime)}</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-sm text-text-secondary mb-3">
                    <MapPin className="w-4 h-4" />
                    <span>
                      {pitch.shopName && `${pitch.shopName}, `}
                      {pitch.location.area}
                      {pitch.location.address && ` - ${pitch.location.address}`}
                    </span>
                    {pitch.location.mapsLink && (
                      <a
                        href={pitch.location.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        View on Map
                      </a>
                    )}
                  </div>

                  {/* Message */}
                  {pitch.message && (
                    <p className="text-text-secondary text-sm mb-4 italic">
                      &quot;{pitch.message}&quot;
                    </p>
                  )}

                  {/* Contact Button */}
                  <Button className="w-full gap-2">
                    <Phone className="w-4 h-4" />
                    Contact
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-card rounded-xl border border-border">
              <div className="text-4xl mb-3">🤷</div>
              <p className="text-text-secondary">No pitches yet. Be the first to respond!</p>
            </div>
          )}

          {/* Add Pitch CTA */}
          <div className="mt-6">
            <Link href={`/post/${post.id}/pitch`}>
              <Button size="lg" className="w-full">
                ➕ Add Your Pitch
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
