'use client';

import Tag from '@/components/ui/Tag';
import { CATEGORIES } from '@/lib/constants';

interface TagFilterProps {
  category: string;
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
}

export default function TagFilter({ category, selectedTags, onTagToggle }: TagFilterProps) {
  // Get tags for the selected category or all trending tags
  const getTags = (): string[] => {
    if (category === 'all') {
      // Return trending/popular tags
      return ['charger', 'acrepair', 'laptop', 'rent', 'urgent', 'mobile', 'plumber', 'camera'];
    }

    const categoryData = CATEGORIES.find(c => c.id === category);
    return categoryData?.tags.slice(0, 12) || [];
  };

  const tags = getTags();

  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Tag
          key={tag}
          variant={selectedTags.includes(tag) ? 'active' : 'default'}
          onClick={() => onTagToggle(tag)}
        >
          #{tag}
        </Tag>
      ))}
    </div>
  );
}
