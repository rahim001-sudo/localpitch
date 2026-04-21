'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload, Link as LinkIcon, Loader2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Tag from '@/components/ui/Tag';
import { CATEGORIES, SURAT_AREAS, AHMEDABAD_AREAS, URGENCY_OPTIONS } from '@/lib/constants';
import { useAuth } from '@/context/AuthContext';
import { createPost, uploadImage } from '@/lib/firebase';

export default function NewPostPage() {
  const router = useRouter();
  const { user, profile, loading: authLoading } = useAuth();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [link, setLink] = useState('');
  const [city, setCity] = useState('Surat');
  const [area, setArea] = useState('');
  const [category, setCategory] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [urgency, setUrgency] = useState('');
  const [customTag, setCustomTag] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const areas = city === 'Surat' ? SURAT_AREAS : AHMEDABAD_AREAS;
  const categoryData = CATEGORIES.find(c => c.id === category);
  const suggestedTags = categoryData?.tags.slice(0, 12) || [];

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?redirect=/post/new');
    }
  }, [user, authLoading, router]);

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const addCustomTag = () => {
    if (customTag && !selectedTags.includes(customTag)) {
      setSelectedTags([...selectedTags, customTag.toLowerCase().replace(/\s+/g, '-')]);
      setCustomTag('');
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image must be less than 5MB');
        return;
      }
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user || !profile) {
      router.push('/login');
      return;
    }

    if (!title || !category || !area || !urgency) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      let imageUrl = '';

      // Upload image if provided
      if (imageFile) {
        const path = `posts/${user.uid}/${Date.now()}_${imageFile.name}`;
        imageUrl = await uploadImage(imageFile, path);
      }

      // Create post
      const postId = await createPost({
        userId: user.uid,
        title,
        description,
        link: link || undefined,
        image: imageUrl || undefined,
        category,
        tags: selectedTags,
        area,
        city,
        urgency
      });

      router.push(`/post/${postId}`);
    } catch (err) {
      console.error('Error creating post:', err);
      setError('Failed to create post. Please try again.');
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
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center">
          <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-text-primary">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>
          <h1 className="flex-1 text-center font-semibold text-text-primary">New Post</h1>
          <div className="w-16"></div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-urgent/10 border border-urgent/20 rounded-lg text-urgent text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              What do you need? *
            </label>
            <Input
              type="text"
              placeholder="e.g., iPhone 15 Pro Max Charger"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              className="w-full h-24 px-4 py-3 bg-card border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Describe what you're looking for in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Product Link */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Product Link (Optional)
            </label>
            <Input
              type="url"
              placeholder="https://amazon.in/dp/..."
              value={link}
              onChange={(e) => setLink(e.target.value)}
              icon={<LinkIcon className="w-4 h-4" />}
            />
            <p className="text-xs text-text-muted mt-1">Paste Amazon/Flipkart link for reference</p>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Image (Optional)
            </label>
            <label className="block">
              <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                imagePreview ? 'border-primary' : 'border-border hover:border-primary'
              }`}>
                {imagePreview ? (
                  <div className="relative">
                    <img src={imagePreview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setImageFile(null);
                        setImagePreview(null);
                      }}
                      className="absolute top-2 right-2 bg-urgent text-white rounded-full p-1 text-sm"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 mx-auto text-text-muted mb-2" />
                    <p className="text-text-secondary">Click to upload or drag & drop</p>
                    <p className="text-xs text-text-muted mt-1">PNG, JPG up to 5MB</p>
                  </>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Category *
            </label>
            <Select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSelectedTags([]);
              }}
              placeholder="Select a category"
              options={CATEGORIES.map(c => ({ value: c.id, label: `${c.icon} ${c.name}` }))}
              required
            />
          </div>

          {/* Tags */}
          {category && (
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Tags
              </label>
              <p className="text-xs text-text-muted mb-3">Select relevant tags or add custom ones</p>

              {/* Suggested Tags */}
              <div className="flex flex-wrap gap-2 mb-3">
                {suggestedTags.map((tag) => (
                  <Tag
                    key={tag}
                    variant={selectedTags.includes(tag) ? 'active' : 'default'}
                    onClick={() => handleTagToggle(tag)}
                  >
                    #{tag}
                  </Tag>
                ))}
              </div>

              {/* Selected Tags */}
              {selectedTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3 p-3 bg-elevated rounded-lg">
                  <span className="text-xs text-text-muted w-full mb-1">Selected:</span>
                  {selectedTags.map((tag) => (
                    <Tag
                      key={tag}
                      variant="active"
                      removable
                      onRemove={() => handleTagToggle(tag)}
                    >
                      #{tag}
                    </Tag>
                  ))}
                </div>
              )}

              {/* Custom Tag */}
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Add custom tag..."
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomTag())}
                />
                <Button type="button" variant="outline" onClick={addCustomTag}>
                  Add
                </Button>
              </div>
            </div>
          )}

          {/* City & Area */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                City *
              </label>
              <Select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setArea('');
                }}
                options={[
                  { value: 'Surat', label: 'Surat' },
                  { value: 'Ahmedabad', label: 'Ahmedabad' }
                ]}
              />
            </div>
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
          </div>

          {/* Urgency */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              When do you need it? *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {URGENCY_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setUrgency(option.id)}
                  className={`p-3 rounded-lg border text-center transition-colors ${
                    urgency === option.id
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-card text-text-secondary hover:border-primary/50'
                  }`}
                >
                  <span className="text-xl block mb-1">{option.icon}</span>
                  <span className="text-sm">{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Creating...
              </>
            ) : (
              '📤 Post Requirement'
            )}
          </Button>

          <p className="text-xs text-text-muted text-center">
            By posting, you agree to our Terms of Service and Privacy Policy
          </p>
        </form>
      </main>
    </div>
  );
}
