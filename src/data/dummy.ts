import { Post, User, Pitch } from '@/types';

export const DUMMY_USERS: User[] = [
  {
    id: '1',
    email: 'priya.mehta@gmail.com',
    username: 'PMehta17',
    displayName: 'Priya Mehta',
    avatar: 'butterfly',
    phone: '+91 98765 43210',
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    email: 'amit.shah@gmail.com',
    username: 'AShah88',
    displayName: 'Amit Shah',
    avatar: 'tiger',
    phone: '+91 87654 32109',
    createdAt: new Date('2024-02-20')
  },
  {
    id: '3',
    email: 'rahul.kumar@gmail.com',
    username: 'RKumar55',
    displayName: 'Rahul Kumar',
    avatar: 'eagle',
    createdAt: new Date('2024-03-10')
  },
  {
    id: '4',
    email: 'neha.patel@gmail.com',
    username: 'NPatel23',
    displayName: 'Neha Patel',
    avatar: 'peacock',
    createdAt: new Date('2024-03-25')
  },
  {
    id: '5',
    email: 'vikram.singh@gmail.com',
    username: 'SwiftPanther42',
    avatar: 'wolf',
    createdAt: new Date('2024-04-01')
  }
];

export const DUMMY_POSTS: Post[] = [
  {
    id: '1',
    userId: '1',
    user: DUMMY_USERS[0],
    title: 'iPhone 15 Pro Max Charger - Original Apple 20W',
    description: 'Looking for original Apple 20W USB-C charger. Type-C port. Don\'t want duplicate or local made. Need original with box if possible.',
    link: 'https://www.amazon.in/dp/B0CHWN7',
    image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?w=400',
    category: 'electronics',
    tags: ['charger', 'apple', 'mobile', 'original'],
    area: 'Varachha',
    city: 'Surat',
    urgency: 'today',
    status: 'active',
    pitchCount: 3,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
  },
  {
    id: '2',
    userId: '4',
    user: DUMMY_USERS[3],
    title: 'AC not cooling properly - Need repair service',
    description: '1.5 ton split AC, Voltas. Not cooling properly, might be gas issue. Need experienced technician who can check and fix today if possible.',
    category: 'services',
    tags: ['acrepair', 'urgent', 'appliance-repair'],
    area: 'Adajan',
    city: 'Surat',
    urgency: 'today',
    status: 'active',
    pitchCount: 5,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 hours ago
  },
  {
    id: '3',
    userId: '5',
    user: DUMMY_USERS[4],
    title: 'Need DSLR Camera for weekend - 2 days rental',
    description: 'Looking for Canon or Nikon DSLR with 18-55mm lens for a family function. Need for Saturday and Sunday. Will return in good condition.',
    category: 'rentals',
    tags: ['camera', 'dslr', 'weekend'],
    area: 'Satellite',
    city: 'Ahmedabad',
    urgency: '2-3days',
    status: 'active',
    pitchCount: 2,
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
  },
  {
    id: '4',
    userId: '3',
    user: DUMMY_USERS[2],
    title: 'Laptop RAM upgrade - 8GB DDR4',
    description: 'Need 8GB DDR4 RAM for HP laptop. 2666MHz preferred. Should be compatible with HP 15s series.',
    link: 'https://www.amazon.in/dp/B07ZHKP3',
    category: 'electronics',
    tags: ['laptop', 'ram', 'accessories', 'hp'],
    area: 'Ring Road',
    city: 'Surat',
    urgency: '2-3days',
    status: 'active',
    pitchCount: 4,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000) // 8 hours ago
  },
  {
    id: '5',
    userId: '2',
    user: DUMMY_USERS[1],
    title: 'Electrician needed for new fan installation',
    description: 'Need to install 3 ceiling fans in new apartment. Already have the fans, just need installation service. Prefer someone who can come tomorrow morning.',
    category: 'services',
    tags: ['electrician', 'installation', 'home'],
    area: 'Prahlad Nagar',
    city: 'Ahmedabad',
    urgency: '2-3days',
    status: 'active',
    pitchCount: 6,
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000) // 12 hours ago
  },
  {
    id: '6',
    userId: '1',
    user: DUMMY_USERS[0],
    title: 'Boat Rockerz 450 Headphones - Black',
    description: 'Looking for Boat Rockerz 450 wireless headphones in black color. Amazon price is 1499 but delivery is 3 days. Need faster if available locally.',
    link: 'https://www.amazon.in/dp/B07Q8THRB',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    category: 'electronics',
    tags: ['headphones', 'boat', 'wireless', 'accessories'],
    area: 'City Light',
    city: 'Surat',
    urgency: 'today',
    status: 'active',
    pitchCount: 2,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000) // 1 hour ago
  },
  {
    id: '7',
    userId: '4',
    user: DUMMY_USERS[3],
    title: 'Plumber for bathroom leakage',
    description: 'Water leaking from bathroom ceiling. Need experienced plumber to identify source and fix. Can be done any day this week.',
    category: 'services',
    tags: ['plumber', 'leakage', 'bathroom'],
    area: 'Vesu',
    city: 'Surat',
    urgency: 'thisweek',
    status: 'active',
    pitchCount: 3,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 day ago
  },
  {
    id: '8',
    userId: '3',
    user: DUMMY_USERS[2],
    title: 'Projector for birthday party - 1 day rental',
    description: 'Need a projector for outdoor birthday party. Full HD preferred. Also need screen if available. Party is next Saturday.',
    category: 'rentals',
    tags: ['projector', 'party', 'rental'],
    area: 'SG Highway',
    city: 'Ahmedabad',
    urgency: 'thisweek',
    status: 'active',
    pitchCount: 1,
    createdAt: new Date(Date.now() - 20 * 60 * 60 * 1000) // 20 hours ago
  }
];

export const DUMMY_PITCHES: Pitch[] = [
  {
    id: '1',
    postId: '1',
    userId: '2',
    user: DUMMY_USERS[1],
    price: 1850,
    deliveryTime: '1hour',
    message: 'Original Apple charger available with box. Can deliver in Varachha area within 1 hour. COD accepted.',
    shopName: 'Mobile World',
    location: {
      area: 'Ring Road',
      address: 'Shop 12, Platinum Plaza, Ring Road',
      mapsLink: 'https://maps.google.com/?q=21.1959,72.8302'
    },
    isSeller: true,
    createdAt: new Date(Date.now() - 1.5 * 60 * 60 * 1000)
  },
  {
    id: '2',
    postId: '1',
    userId: '3',
    user: DUMMY_USERS[2],
    price: 1799,
    deliveryTime: 'pickup',
    message: 'Saw it at Reliance Digital yesterday. They had stock. You can check there.',
    location: {
      area: 'City Light',
      address: 'Reliance Digital, City Light Road'
    },
    isSeller: false,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000)
  },
  {
    id: '3',
    postId: '1',
    userId: '5',
    user: DUMMY_USERS[4],
    price: 1750,
    deliveryTime: 'sameday',
    message: 'I have original charger. Bought extra by mistake. Unused, sealed. Can meet anywhere in Surat.',
    location: {
      area: 'Athwalines'
    },
    isSeller: false,
    createdAt: new Date(Date.now() - 30 * 60 * 1000)
  },
  {
    id: '4',
    postId: '2',
    userId: '2',
    user: DUMMY_USERS[1],
    price: 500,
    deliveryTime: '1hour',
    message: '10+ years experience in AC repair. Can come within 1 hour to check. Gas filling extra if needed.',
    shopName: 'Cool Care AC Services',
    location: {
      area: 'Adajan',
      mapsLink: 'https://maps.google.com/?q=21.1702,72.7912'
    },
    isSeller: true,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000)
  },
  {
    id: '5',
    postId: '4',
    userId: '2',
    user: DUMMY_USERS[1],
    price: 1200,
    deliveryTime: 'sameday',
    message: 'Crucial 8GB DDR4 2666MHz available. Compatible with HP 15s. 3 year warranty.',
    shopName: 'Computer House',
    location: {
      area: 'Ring Road',
      address: 'Computer House, Sahara Darwaja'
    },
    isSeller: true,
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000)
  }
];

// Helper to get posts with filters
export function getFilteredPosts(
  posts: Post[],
  filters: {
    category?: string;
    area?: string;
    city?: string;
    search?: string;
    tags?: string[];
  }
): Post[] {
  return posts.filter(post => {
    if (filters.category && filters.category !== 'all' && post.category !== filters.category) {
      return false;
    }
    if (filters.city && post.city !== filters.city) {
      return false;
    }
    if (filters.area && post.area !== filters.area) {
      return false;
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesTitle = post.title.toLowerCase().includes(searchLower);
      const matchesDesc = post.description.toLowerCase().includes(searchLower);
      const matchesTags = post.tags.some(tag => tag.toLowerCase().includes(searchLower));
      if (!matchesTitle && !matchesDesc && !matchesTags) {
        return false;
      }
    }
    if (filters.tags && filters.tags.length > 0) {
      const hasMatchingTag = filters.tags.some(tag => post.tags.includes(tag));
      if (!hasMatchingTag) {
        return false;
      }
    }
    return true;
  });
}

export function getPitchesForPost(postId: string): Pitch[] {
  return DUMMY_PITCHES.filter(pitch => pitch.postId === postId);
}
