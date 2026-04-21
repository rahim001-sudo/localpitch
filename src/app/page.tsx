'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import PostCard from '@/components/posts/PostCard';
import CategoryFilter from '@/components/posts/CategoryFilter';
import TagFilter from '@/components/posts/TagFilter';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { DUMMY_POSTS, getFilteredPosts } from '@/data/dummy';
import { SURAT_AREAS, AHMEDABAD_AREAS } from '@/lib/constants';

export default function HomePage() {
  const [city, setCity] = useState('Surat');
  const [category, setCategory] = useState('all');
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const areas = city === 'Surat' ? SURAT_AREAS : AHMEDABAD_AREAS;

  const filteredPosts = useMemo(() => {
    return getFilteredPosts(DUMMY_POSTS, {
      category: category,
      city: city,
      area: selectedArea,
      search: searchQuery,
      tags: selectedTags,
    });
  }, [category, city, selectedArea, searchQuery, selectedTags]);

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setCategory('all');
    setSelectedArea('');
    setSelectedTags([]);
    setSearchQuery('');
  };

  const hasActiveFilters = category !== 'all' || selectedArea || selectedTags.length > 0 || searchQuery;

  return (
    <div className="min-h-screen bg-background pb-20 sm:pb-0">
      <Header currentCity={city} onCityChange={setCity} />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="flex gap-2 mb-6">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Search for products, services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<Search className="w-4 h-4" />}
            />
          </div>
          <Button
            variant={showFilters ? 'primary' : 'outline'}
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
          </Button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-card border border-border rounded-xl p-4 mb-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-text-primary">Filters</h3>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary hover:text-primary-light flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  Clear all
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-text-secondary mb-2 block">Area</label>
                <Select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  placeholder="All Areas"
                  options={areas.map(area => ({ value: area, label: area }))}
                />
              </div>
            </div>
          </div>
        )}

        {/* Categories */}
        <section className="mb-6">
          <CategoryFilter selected={category} onChange={setCategory} />
        </section>

        {/* Trending Tags */}
        <section className="mb-6">
          <h3 className="text-sm font-medium text-text-secondary mb-3">
            {category === 'all' ? 'Trending Tags' : 'Filter by Tags'}
          </h3>
          <TagFilter
            category={category}
            selectedTags={selectedTags}
            onTagToggle={handleTagToggle}
          />
        </section>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-sm text-text-muted">Active filters:</span>
            {category !== 'all' && (
              <span className="px-2 py-1 bg-primary/20 text-primary text-sm rounded-full">
                {category}
              </span>
            )}
            {selectedArea && (
              <span className="px-2 py-1 bg-primary/20 text-primary text-sm rounded-full">
                {selectedArea}
              </span>
            )}
            {selectedTags.map(tag => (
              <span key={tag} className="px-2 py-1 bg-primary/20 text-primary text-sm rounded-full">
                #{tag}
              </span>
            ))}
            {searchQuery && (
              <span className="px-2 py-1 bg-primary/20 text-primary text-sm rounded-full">
                &quot;{searchQuery}&quot;
              </span>
            )}
          </div>
        )}

        {/* Results Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">
            Recent Posts
            <span className="ml-2 text-sm font-normal text-text-muted">
              ({filteredPosts.length} {filteredPosts.length === 1 ? 'result' : 'results'})
            </span>
          </h2>
        </div>

        {/* Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              No posts found
            </h3>
            <p className="text-text-secondary mb-4">
              Try adjusting your filters or search query
            </p>
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
