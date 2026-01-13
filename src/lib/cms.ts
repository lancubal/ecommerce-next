export interface Product {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  category: string;
  features: string[];
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Neo-Tokyo Hoodie',
    description: 'Cyberpunk inspired hoodie with advanced thermal regulation.',
    longDescription: 'Embrace the future of streetwear with our Neo-Tokyo Hoodie. Crafted from a proprietary blend of cotton and synthetic fibers, it offers superior breathability while retaining heat in cold environments. The oversized fit and holographic reflective prints make a statement day or night.',
    price: 8900,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7',
    category: 'Apparel',
    features: ['Thermal Regulation', 'Holographic Prints', 'Oversized Fit', 'Water Resistant'],
  },
  {
    id: 'prod_2',
    name: 'Analog Mechanical Keyboard',
    description: 'Tactile switches with vintage aesthetic and modern latency.',
    longDescription: 'Experience the satisfying click and clack of the golden age of computing, reimagined for the modern professional. Our Analog Mechanical Keyboard features custom-lubed tactile switches, PBT keycaps, and a solid aluminum chassis for zero flex.',
    price: 15000,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212',
    category: 'Electronics',
    features: ['Hot-swappable Switches', 'RGB Backlighting', 'Aluminum Chassis', 'USB-C Connection'],
  },
  {
    id: 'prod_3',
    name: 'Wireless Noise-Canceling Earbuds',
    description: 'Immersive sound with 30-hour battery life.',
    longDescription: 'Isolate yourself from the chaos of the city. These earbuds feature industry-leading active noise cancellation, transparency mode for awareness, and a sound profile tuned by audiophiles. With the charging case, you get over 30 hours of playback.',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df',
    category: 'Audio',
    features: ['Active Noise Cancellation', 'Transparency Mode', 'IPX4 Water Resistance', 'Wireless Charging Case'],
  },
  {
    id: 'prod_4',
    name: 'Smart Minimalist Watch',
    description: 'Tracks your health metrics without looking like a computer.',
    longDescription: 'Technology shouldn\'t scream for attention. This hybrid smartwatch combines a classic analog face with discreet smart features. Track your steps, heart rate, and sleep quality, and receive subtle vibration notifications—all with a 6-month battery life.',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
    category: 'Wearables',
    features: ['Hybrid Movement', 'Heart Rate Monitor', 'Sleep Tracking', '6-Month Battery'],
  },
  {
    id: 'prod_5',
    name: 'Ceramic Pour-Over Set',
    description: 'Handcrafted ceramic set for the perfect morning brew.',
    longDescription: 'Elevate your morning ritual with this artisanal pour-over coffee set. Hand-thrown by master potters, the ceramic retains heat perfectly for optimal extraction. Includes a dripper, a serving carafe, and two matching mugs.',
    price: 6500,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772',
    category: 'Home',
    features: ['Handcrafted Ceramic', 'Heat Retention', 'Dishwasher Safe', 'Includes 2 Mugs'],
  },
  {
    id: 'prod_6',
    name: 'Urban Rolltop Backpack',
    description: 'Waterproof storage for your daily commute.',
    longDescription: 'Designed for the urban nomad. This rolltop backpack is constructed from military-grade waterproof nylon. It features a padded laptop sleeve, quick-access side pockets, and an ergonomic back panel for all-day comfort.',
    price: 11000,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
    category: 'Accessories',
    features: ['Waterproof Nylon', '15" Laptop Sleeve', 'Ergonomic Design', '25L Capacity'],
  },
];

export async function getProducts(category?: string): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  if (category) {
    return MOCK_PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }
  return MOCK_PRODUCTS;
}

export async function getProduct(id: string): Promise<Product | undefined> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return MOCK_PRODUCTS.find((p) => p.id === id);
}

export async function getRelatedProducts(category: string, currentId: string): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_PRODUCTS.filter(p => p.category === category && p.id !== currentId).slice(0, 3);
}