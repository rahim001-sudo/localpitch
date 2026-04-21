'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Settings, Edit2, LogOut } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import PostCard from '@/components/posts/PostCard';
import { DUMMY_USERS, DUMMY_POSTS, DUMMY_PITCHES } from '@/data/dummy';
import { formatPrice, getDeliveryLabel } from '@/lib/utils';
import BottomNav from '@/components/layout/BottomNav';

// Demo: Using first user as logged in user
const currentUser = DUMMY_USERS[0];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'posts' | 'pitches' | 'saved'>('posts');

  // Filter posts and pitches for current user
  const myPosts = DUMMY_POSTS.filter(p => p.userId === currentUser.id);
  const myPitches = DUMMY_PITCHES.filter(p => p.userId === currentUser.id);

  const tabs = [
    { id: 'posts', label: 'My Posts', count: myPosts.length },
    { id: 'pitches', label: 'My Pitches', count: myPitches.length },
    { id: 'saved', label: 'Saved', count: 0 },
  ] as const;

  return (
    <div className="min-h-screen bg-background pb-20 sm:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-text-primary">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>
          <h1 className="font-semibold text-text-primary">Dashboard</h1>
          <button className="p-2 hover:bg-card rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {/* Profile Card */}
        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="flex items-start gap-4">
            <Avatar avatarId={currentUser.avatar} size="lg" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-text-primary">{currentUser.username}</h2>
                <button className="p-1 hover:bg-elevated rounded">
                  <Edit2 className="w-4 h-4 text-text-muted" />
                </button>
              </div>
              {currentUser.displayName && (
                <p className="text-text-secondary">{currentUser.displayName}</p>
              )}
              <p className="text-sm text-text-muted mt-1">{currentUser.email}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center p-3 bg-elevated rounded-lg">
              <p className="text-2xl font-bold text-primary">{myPosts.length}</p>
              <p className="text-xs text-text-muted">Posts</p>
            </div>
            <div className="text-center p-3 bg-elevated rounded-lg">
              <p className="text-2xl font-bold text-success">{myPitches.length}</p>
              <p className="text-xs text-text-muted">Pitches</p>
            </div>
            <div className="text-center p-3 bg-elevated rounded-lg">
              <p className="text-2xl font-bold text-warning">0</p>
              <p className="text-xs text-text-muted">Saved</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <Link href="/post/new" className="flex-1">
              <Button className="w-full">+ New Post</Button>
            </Link>
            <Button variant="outline" className="gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 text-center text-sm font-medium transition-colors relative ${
                activeTab === tab.id
                  ? 'text-primary'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-1 text-xs bg-elevated px-2 py-0.5 rounded-full">
                  {tab.count}
                </span>
              )}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'posts' && (
          <div className="space-y-4">
            {myPosts.length > 0 ? (
              myPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            ) : (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">📝</div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">No posts yet</h3>
                <p className="text-text-secondary mb-4">Post your first requirement</p>
                <Link href="/post/new">
                  <Button>Create Post</Button>
                </Link>
              </div>
            )}
          </div>
        )}

        {activeTab === 'pitches' && (
          <div className="space-y-4">
            {myPitches.length > 0 ? (
              myPitches.map((pitch) => {
                const post = DUMMY_POSTS.find(p => p.id === pitch.postId);
                return (
                  <Link key={pitch.id} href={`/post/${pitch.postId}`}>
                    <div className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-sm text-text-muted">Your pitch on:</p>
                          <h3 className="font-medium text-text-primary">{post?.title}</h3>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          pitch.isSeller
                            ? 'bg-success/20 text-success'
                            : 'bg-primary/20 text-primary'
                        }`}>
                          {pitch.isSeller ? 'Seller' : 'Helper'}
                        </span>
                      </div>
                      <div className="flex gap-4 text-sm">
                        <span className="text-success font-semibold">{formatPrice(pitch.price)}</span>
                        <span className="text-text-secondary">{getDeliveryLabel(pitch.deliveryTime)}</span>
                      </div>
                    </div>
                  </Link>
                );
              })
            ) : (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">💬</div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">No pitches yet</h3>
                <p className="text-text-secondary mb-4">Start responding to posts</p>
                <Link href="/">
                  <Button>Browse Posts</Button>
                </Link>
              </div>
            )}
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🔖</div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">No saved posts</h3>
            <p className="text-text-secondary mb-4">Save posts to view them later</p>
            <Link href="/">
              <Button variant="outline">Browse Posts</Button>
            </Link>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
