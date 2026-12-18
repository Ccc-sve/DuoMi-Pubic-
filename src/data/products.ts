import type { Product, ProductId } from '../types';

/**
 * DUOMI product catalogue — the single source of truth for the whole site.
 * Prices and feature lists are used verbatim on every page and in the
 * comparison table, so the information always stays consistent.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'lite',
    name: 'DUOMI LITE',
    tagline: 'Everyday cleaning, made simple.',
    price: 499,
    shortDescription:
      'A friendly, dependable robot vacuum for basic cleaning — controlled right from your phone.',
    description:
      'The DUOMI LITE keeps everyday dust and crumbs under control without any fuss. ' +
      'Set a schedule in the app, let it glide around your home, and come back to tidier floors. ' +
      'It is the most affordable way to bring a DUOMI into your home, and it is happiest in ' +
      'apartments, condos and compact homes.',
    keyFeatures: [
      'Basic cleaning for everyday dust and crumbs',
      'App control — start, pause and schedule from your phone',
      'Compact size that suits apartments and small homes',
    ],
    specs: {
      navigation: 'Basic',
      obstacleAvoidance: '—',
      appControl: 'Yes',
      autoDustCollection: '—',
      autoMopCleaning: '—',
    },
    searchTags: ['budget', 'affordable', 'entry level', 'basic', 'app', 'small home'],
    filterFeatures: ['app'],
    bestFor: 'Budget',
    image: './images/product-lite.svg',
    accent: 'lite',
    rating: 4.6,
  },
  {
    id: 'pro',
    name: 'DUOMI PRO',
    tagline: 'Smarter routes, fewer collisions.',
    price: 999,
    shortDescription:
      'LiDAR navigation and obstacle avoidance for homes that need a robot with a sense of direction.',
    description:
      'The DUOMI PRO maps your home with LiDAR and plans its route instead of wandering. ' +
      'It cleans in tidy rows, avoids furniture and cables, and learns the layout of every room. ' +
      'If you want dependable, efficient cleaning across a whole home — without upgrading to ' +
      'self-cleaning extras — the PRO is the sweet spot.',
    keyFeatures: [
      'LiDAR navigation that maps your home and cleans in neat rows',
      'Obstacle avoidance that steers around furniture and cables',
      'App control — schedules, room targeting and cleaning history',
    ],
    specs: {
      navigation: 'LiDAR',
      obstacleAvoidance: 'Yes',
      appControl: 'Yes',
      autoDustCollection: '—',
      autoMopCleaning: '—',
    },
    searchTags: ['lidar', 'mapping', 'obstacle avoidance', 'smart', 'navigation'],
    filterFeatures: ['app', 'lidar', 'avoid'],
    bestFor: 'Smart Navigation',
    image: './images/product-pro.svg',
    accent: 'pro',
    rating: 4.8,
  },
  {
    id: 'ultra',
    name: 'DUOMI ULTRA',
    tagline: 'The closest thing to never thinking about cleaning.',
    price: 1999,
    shortDescription:
      'AI + LiDAR navigation with automatic dust collection and mop cleaning — a fully hands-off routine.',
    description:
      'The DUOMI ULTRA is our flagship. AI plus LiDAR navigation builds a precise map of your ' +
      'home and learns to avoid everyday obstacles. When it finishes, it returns to its station to ' +
      'empty its own dust bin and clean its own mop — so you only touch it once in a while, ' +
      'not after every run. Built for large homes, busy families and anyone who wants cleaning ' +
      'to simply happen.',
    keyFeatures: [
      'AI + LiDAR navigation with intelligent obstacle avoidance',
      'Automatic dust collection — the station empties the robot for you',
      'Automatic mop cleaning — washed and dried at the station',
      'App control — full maps, schedules and zone cleaning',
    ],
    specs: {
      navigation: 'AI + LiDAR',
      obstacleAvoidance: 'Yes (AI)',
      appControl: 'Yes',
      autoDustCollection: 'Yes',
      autoMopCleaning: 'Yes',
    },
    searchTags: ['ai', 'lidar', 'self cleaning', 'auto empty', 'auto mop', 'flagship', 'large home'],
    filterFeatures: ['app', 'lidar', 'avoid', 'ai', 'dust', 'mop'],
    bestFor: 'Full Automation',
    image: './images/product-ultra.svg',
    accent: 'ultra',
    rating: 4.9,
  },
];

export const PRODUCT_BY_ID: Record<ProductId, Product> = {
  lite: PRODUCTS[0],
  pro: PRODUCTS[1],
  ultra: PRODUCTS[2],
};

export function getProduct(id: ProductId): Product {
  return PRODUCT_BY_ID[id];
}

/** Format a price in Malaysian Ringgit, e.g. 1999 → "RM1,999". */
export function formatRM(amount: number): string {
  return `RM${amount.toLocaleString('en-MY')}`;
}

/* ------------------------------------------------------------------ */
/* Product-page filtering                                              */
/* ------------------------------------------------------------------ */

export interface PriceFilter {
  id: string;
  label: string;
  test: (price: number) => boolean;
}

export const PRICE_FILTERS: PriceFilter[] = [
  { id: 'all', label: 'All prices', test: () => true },
  { id: 'under600', label: 'Below RM600', test: (p) => p < 600 },
  { id: 'mid', label: 'RM600 – RM1,500', test: (p) => p >= 600 && p <= 1500 },
  { id: 'over1500', label: 'Above RM1,500', test: (p) => p > 1500 },
];

export interface FeatureFilter {
  id: string;
  label: string;
  matches: (product: Product) => boolean;
}

export const FEATURE_FILTERS: FeatureFilter[] = [
  { id: 'app', label: 'App control', matches: (p) => p.filterFeatures.includes('app') },
  { id: 'lidar', label: 'LiDAR navigation', matches: (p) => p.filterFeatures.includes('lidar') },
  { id: 'avoid', label: 'Obstacle avoidance', matches: (p) => p.filterFeatures.includes('avoid') },
  { id: 'ai', label: 'AI navigation', matches: (p) => p.filterFeatures.includes('ai') },
  {
    id: 'dust',
    label: 'Automatic dust collection',
    matches: (p) => p.filterFeatures.includes('dust'),
  },
  { id: 'mop', label: 'Automatic mop cleaning', matches: (p) => p.filterFeatures.includes('mop') },
];

/** Order of the comparison-table categories (specification §3, page 3). */
export const COMPARISON_CATEGORIES: {
  key: keyof Product['specs'];
  label: string;
}[] = [
  { key: 'navigation', label: 'Navigation' },
  { key: 'obstacleAvoidance', label: 'Obstacle avoidance' },
  { key: 'appControl', label: 'App control' },
  { key: 'autoDustCollection', label: 'Automatic dust collection' },
  { key: 'autoMopCleaning', label: 'Automatic mop cleaning' },
];
