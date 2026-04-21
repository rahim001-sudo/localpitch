'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, MapPin, Loader2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { SURAT_AREAS, AHMEDABAD_AREAS, DELIVERY_OPTIONS } from '@/lib/constants';
import { useAuth } from '@/context/AuthContext';
import { createPitch, getPost } from '@/lib/firebase';
import { DUMMY_POSTS } from '@/data/dummy';

interface PitchPageProps {
  params: Promise<{ id: string }>;
}

export default function AddPitchPage({ params }: PitchPageProps) {
  const { id: postId } = use(params);
  const router = useRouter();
  const { user, profile, loading: authLoading } = useAuth();

  const [post, setPost] = useState<{ title: string; city: string } | null>(null);
  const [price, setPrice] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [message, setMessage] = useState('');
  const [shopName, setShopName] = useState('');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [mapsLink, setMapsLink] = useState('');
  const [isSeller, setIsSeller] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load post data
  useEffect(() => {
    async function loadPost() {
      // Try Firebase first, fallback to dummy data
      const firebasePost = await getPost(postId);
      if (firebasePost) {
        setPost({ title: firebasePost.title, city: firebasePost.city });
      } else {
        // Fallback to dummy data
        const dummyPost = DUMMY_POSTS.find(p => p.id === postId);
        if (dummyPost) {
          setPost({ title: dummyPost.title, city: dummyPost.city });
        }
      }
    }
    loadPost();
  }, [postId]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push(`/login?redirect=/post/${postId}/pitch`);
    }
  }, [user, authLoading, router, postId]);

  const areas = post?.city === 'Ahmedabad' ? AHMEDABAD_AREAS : SURAT_AREAS;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user || !profile) {
      router.push('/login');
      return;
    }

    if (!price || !deliveryTime || !area) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await createPitch({
        postId,
        userId: user.uid,
        price: parseFloat(price),
        deliveryTime,
        message: message || undefined,
        shopName: shopName || undefined,
        location: {
          area,
          address: address || undefined,
          mapsLink: mapsLink || undefined,
        },
        isSeller
      });

      router.push(`/post/${postId}`);
    } catch (err) {
      console.error('Error creating pitch:', err);
      setError('Failed to submit pitch. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center">
          <Link href={`/post/${postId}`} className="flex items-center gap-2 text-text-secondary hover:text-text-primary">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>
          <h1 className="flex-1 text-center font-semibold text-text-primary">Add Pitch</h1>
          <div className="w-16"></div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Post Reference */}
        {post && (
          <div className="bg-card border border-border rounded-lg p-4 mb-6">
            <p className="text-xs text-text-muted mb-1">Responding to:</p>
            <p className="font-medium text-text-primary">{post.title}</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-urgent/10 border border-urgent/20 rounded-lg text-urgent text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* I am a */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              I am a *
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIsSeller(true)}
                className={`p-4 rounded-lg border text-center transition-colors ${
                  isSeller
                    ? 'border-success bg-success/10 text-success'
                    : 'border-border bg-card text-text-secondary hover:border-success/50'
                }`}
              >
                <span className="text-2xl block mb-1">🏪</span>
                <span className="font-medium">Seller</span>
                <p className="text-xs mt-1 opacity-70">I sell this product/service</p>
              </button>
              <button
                type="button"
                onClick={() => setIsSeller(false)}
                className={`p-4 rounded-lg border text-center transition-colors ${
                  !isSeller
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-card text-text-secondary hover:border-primary/50'
                }`}
              >
                <span className="text-2xl block mb-1">💡</span>
                <span className="font-medium">Helper</span>
                <p className="text-xs mt-1 opacity-70">I know where to find it</p>
              </button>
            </div>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Price (₹) *
            </label>
            <Input
              type="number"
              placeholder="e.g., 1500"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              min="0"
            />
          </div>

          {/* Delivery Time */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Delivery / Availability *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {DELIVERY_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setDeliveryTime(option.id)}
                  className={`p-3 rounded-lg border text-center transition-colors ${
                    deliveryTime === option.id
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-card text-text-secondary hover:border-primary/50'
                  }`}
                >
                  <span className="text-lg block mb-1">{option.icon}</span>
                  <span className="text-sm">{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Shop Name (for sellers) */}
          {isSeller && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Shop / Business Name
              </label>
              <Input
                type="text"
                placeholder="e.g., Mobile World"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
              />
            </div>
          )}

          {/* Area */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Area *
            </label>
            <Select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="Select area"
              options={areas.map(a => ({ value: a, label: a }))}
              required
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Address (Optional)
            </label>
            <Input
              type="text"
              placeholder="Shop address or landmark"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* Google Maps Link */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Google Maps Link (Optional)
            </label>
            <Input
              type="url"
              placeholder="https://maps.google.com/..."
              value={mapsLink}
              onChange={(e) => setMapsLink(e.target.value)}
              icon={<MapPin className="w-4 h-4" />}
            />
            <p className="text-xs text-text-muted mt-1">
              Share your shop location for easy navigation
            </p>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Message
            </label>
            <textarea
              className="w-full h-24 px-4 py-3 bg-card border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Any additional details about your offer..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {/* Submit */}
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Submitting...
              </>
            ) : (
              '✓ Submit Pitch'
            )}
          </Button>

          <p className="text-xs text-text-muted text-center">
            Your contact details will be shared with the post owner
          </p>
        </form>
      </main>
    </div>
  );
}
