import { Category } from '@/types';

export const CATEGORIES: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    icon: '📱',
    tags: [
      'mobile', 'laptop', 'charger', 'earphones', 'headphones', 'speaker',
      'tablet', 'smartwatch', 'camera', 'powerbank', 'cable', 'adapter',
      'tv', 'monitor', 'keyboard', 'mouse', 'harddisk', 'pendrive',
      'printer', 'router', 'repair', 'accessories', 'gaming', 'console'
    ]
  },
  {
    id: 'services',
    name: 'Services',
    icon: '🔧',
    tags: [
      'acrepair', 'plumber', 'electrician', 'carpenter', 'painter',
      'cleaning', 'pestcontrol', 'appliance-repair', 'shifting',
      'laundry', 'tailor', 'mechanic', 'tutor', 'photography',
      'catering', 'eventplanning', 'interiordesign', 'legal', 'ca'
    ]
  },
  {
    id: 'rentals',
    name: 'Rentals',
    icon: '🏠',
    tags: [
      'furniture', 'camera', 'bike', 'car', 'projector', 'tent',
      'sound-system', 'tools', 'laptop', 'gaming-console',
      'party-supplies', 'wedding', 'decoration', 'costume'
    ]
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: '👕',
    tags: [
      'mens', 'womens', 'kids', 'ethnic', 'western', 'footwear',
      'bags', 'watches', 'jewelry', 'sunglasses', 'accessories'
    ]
  },
  {
    id: 'home-kitchen',
    name: 'Home & Kitchen',
    icon: '🏡',
    tags: [
      'furniture', 'appliances', 'decor', 'utensils', 'storage',
      'lighting', 'mattress', 'curtains', 'cleaning-supplies'
    ]
  },
  {
    id: 'health',
    name: 'Health & Pharmacy',
    icon: '💊',
    tags: [
      'medicines', 'supplements', 'equipment', 'ayurvedic',
      'fitness', 'personalcare', 'babycare', 'firstaid'
    ]
  },
  {
    id: 'auto',
    name: 'Auto & Vehicles',
    icon: '🚗',
    tags: [
      'spareparts', 'accessories', 'tyres', 'battery', 'service',
      'insurance', 'buy', 'sell', 'rent', 'bicycle', 'ev'
    ]
  },
  {
    id: 'books',
    name: 'Books & Stationery',
    icon: '📚',
    tags: [
      'textbooks', 'novels', 'competitive', 'office', 'art',
      'school', 'college', 'secondhand', 'notes'
    ]
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    icon: '⚽',
    tags: [
      'cricket', 'football', 'badminton', 'gym', 'cycling',
      'swimming', 'yoga', 'outdoor', 'indoor', 'equipment'
    ]
  },
  {
    id: 'other',
    name: 'Other',
    icon: '📦',
    tags: ['miscellaneous', 'custom', 'unique']
  }
];

export const SURAT_AREAS = [
  'Varachha', 'Adajan', 'Vesu', 'Athwalines', 'Katargam', 'Udhna',
  'Piplod', 'Pal', 'Rander', 'Dumas', 'Sachin', 'Pandesara',
  'Ring Road', 'Althan', 'Bhatar', 'Sagrampura', 'Nanpura',
  'City Light', 'Parle Point', 'Dindoli', 'Limbayat'
];

export const AHMEDABAD_AREAS = [
  'Navrangpura', 'Satellite', 'Bodakdev', 'Vastrapur', 'SG Highway',
  'Prahlad Nagar', 'Thaltej', 'Gota', 'Chandkheda', 'Maninagar',
  'CG Road', 'Paldi', 'Ellis Bridge', 'Ashram Road', 'Sabarmati',
  'Bopal', 'South Bopal', 'Ghatlodiya', 'Gurukul', 'Memnagar',
  'Naranpura', 'Ambawadi', 'Law Garden', 'Shahibaug', 'Nikol'
];

export const CITIES = ['Surat', 'Ahmedabad'] as const;

export const URGENCY_OPTIONS = [
  { id: 'today', label: 'Today', icon: '⚡' },
  { id: '2-3days', label: '2-3 Days', icon: '📅' },
  { id: 'thisweek', label: 'This Week', icon: '🗓️' },
  { id: 'flexible', label: 'Flexible', icon: '🕐' }
] as const;

export const DELIVERY_OPTIONS = [
  { id: '1hour', label: '1 Hour', icon: '⚡' },
  { id: 'sameday', label: 'Same Day', icon: '📦' },
  { id: 'tomorrow', label: 'Tomorrow', icon: '📅' },
  { id: 'pickup', label: 'Pick Up', icon: '🏪' }
] as const;

export const AVATARS = [
  { id: 'tiger', emoji: '🐯', name: 'Tiger' },
  { id: 'lion', emoji: '🦁', name: 'Lion' },
  { id: 'panda', emoji: '🐼', name: 'Panda' },
  { id: 'fox', emoji: '🦊', name: 'Fox' },
  { id: 'wolf', emoji: '🐺', name: 'Wolf' },
  { id: 'eagle', emoji: '🦅', name: 'Eagle' },
  { id: 'owl', emoji: '🦉', name: 'Owl' },
  { id: 'dolphin', emoji: '🐬', name: 'Dolphin' },
  { id: 'butterfly', emoji: '🦋', name: 'Butterfly' },
  { id: 'elephant', emoji: '🐘', name: 'Elephant' },
  { id: 'parrot', emoji: '🦜', name: 'Parrot' },
  { id: 'peacock', emoji: '🦚', name: 'Peacock' },
  { id: 'dog', emoji: '🐕', name: 'Dog' },
  { id: 'cat', emoji: '🐈', name: 'Cat' },
  { id: 'bear', emoji: '🐻', name: 'Bear' },
  { id: 'shark', emoji: '🦈', name: 'Shark' }
];

export const ADJECTIVES = [
  'Swift', 'Bold', 'Quick', 'Cool', 'Fast', 'Silent', 'Bright', 'Calm', 'Sharp',
  'Clever', 'Happy', 'Lucky', 'Mighty', 'Noble', 'Proud', 'Brave', 'Chill',
  'Epic', 'Fresh', 'Grand', 'Jolly', 'Keen', 'Lively', 'Nifty', 'Prime',
  'Rapid', 'Smart', 'Snappy', 'Turbo', 'Wise'
];

export const NOUNS = [
  'Mango', 'Tiger', 'Panda', 'Bazaar', 'Cheetah', 'Owl', 'Lion', 'Falcon',
  'Phoenix', 'Dolphin', 'Sparrow', 'Hawk', 'Jaguar', 'Cobra', 'Wolf',
  'Bear', 'Fox', 'Rocket', 'Comet', 'Star', 'Ninja', 'Samurai', 'Bolt',
  'Flash', 'Thunder', 'Storm', 'Blaze', 'Frost', 'Shadow', 'Spirit'
];
