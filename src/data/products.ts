import type { Product, ProductId } from '../types';

/**
 * Duomi product catalogue — the single source of truth for the whole site.
 * Prices, taglines and feature lists come from the approved design and are
 * used verbatim on every page and in the comparison table.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'lite',
    name: 'Duomi LITE',
    tagline: 'Dust, done.',
    price: 499,
    shortDescription:
      'App control and schedules. Cleans in straight rows, up to 750 sq ft per charge.',
    description:
      'The Duomi LITE keeps everyday dust and crumbs under control without any fuss. ' +
      'Set a schedule in the app, let it clean while you are out, and come home to tidier floors. ' +
      'It is the most affordable way to bring a Duomi into your home, and it is happiest in ' +
      'apartments, condos and compact homes.',
    keyFeatures: [
      'App control and schedules',
      'Cleans in straight rows',
      'Up to 750 sq ft per charge',
    ],
    specs: {
      navigation: 'Basic',
      obstacleAvoidance: '—',
      appControl: 'Yes',
      autoDustCollection: '—',
      autoMopCleaning: '—',
    },
    searchTags: ['budget', 'affordable', 'entry level', 'basic', 'app', 'small home', '750'],
    filterFeatures: ['app'],
    bestFor: 'Budget',
    image: './images/product-lite.png',
    accent: 'lite',
    rating: 4.0,
  },
  {
    id: 'pro',
    name: 'Duomi PRO',
    tagline: 'Knows its way around.',
    price: 999,
    shortDescription:
      'A LiDAR map of your home. Avoids shoes, toys and cables, up to 1,400 sq ft per charge.',
    description:
      'The Duomi PRO maps your home with LiDAR and plans its route instead of wandering. ' +
      'It cleans in tidy rows, avoids furniture and cables, and learns the layout of every room. ' +
      'If you want dependable, efficient cleaning across a whole home — without upgrading to ' +
      'self-cleaning extras — the PRO is the sweet spot.',
    keyFeatures: [
      'LiDAR map of your home',
      'Avoids shoes, toys and cables',
      'Up to 1,400 sq ft per charge',
    ],
    specs: {
      navigation: 'LiDAR',
      obstacleAvoidance: 'Yes',
      appControl: 'Yes',
      autoDustCollection: '—',
      autoMopCleaning: '—',
    },
    searchTags: ['lidar', 'mapping', 'obstacle avoidance', 'smart', 'navigation', '1400'],
    filterFeatures: ['app', 'lidar', 'avoid'],
    bestFor: 'Smart Navigation',
    image: './images/product-pro.png',
    accent: 'pro',
    rating: 4.7,
  },
  {
    id: 'ultra',
    name: 'Duomi ULTRA',
    tagline: 'Cleans up after itself.',
    price: 1999,
    shortDescription:
      'Vacuums and mops. Empties its dust and washes its mop, up to 2,150 sq ft per charge.',
    description:
      'The Duomi ULTRA is our flagship. AI plus LiDAR navigation builds a precise map of your ' +
      'home and learns to avoid everyday obstacles. When it finishes, it returns to its dock to ' +
      'empty its own dust and wash its own mop — so you only touch it once in a while, ' +
      'not after every run. Built for large homes, busy families and anyone who wants cleaning ' +
      'to simply happen.',
    keyFeatures: [
      'Vacuums and mops',
      'Empties its dust and washes its mop',
      'Up to 2,150 sq ft per charge',
    ],
    specs: {
      navigation: 'AI + LiDAR',
      obstacleAvoidance: 'Yes (AI)',
      appControl: 'Yes',
      autoDustCollection: 'Yes',
      autoMopCleaning: 'Yes',
    },
    searchTags: ['ai', 'lidar', 'self cleaning', 'auto empty', 'auto mop', 'flagship', 'large home', '2150'],
    filterFeatures: ['app', 'lidar', 'avoid', 'dust', 'mop'],
    bestFor: 'Full Automation',
    image: './images/product-ultra.png',
    accent: 'ultra',
    rating: 4.3,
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
  { id: 'under500', label: 'Below RM500', test: (p) => p < 500 },
  { id: 'mid', label: 'RM500 – RM1,000', test: (p) => p >= 500 && p <= 1000 },
  { id: 'over1000', label: 'Above RM1,000', test: (p) => p > 1000 },
];

export interface FeatureFilter {
  id: string;
  label: string;
  matches: (product: Product) => boolean;
}

export const FEATURE_FILTERS: FeatureFilter[] = [
  { id: 'app', label: 'App control', matches: (p) => p.filterFeatures.includes('app') },
  { id: 'lidar', label: 'Maps my rooms (LiDAR)', matches: (p) => p.filterFeatures.includes('lidar') },
  { id: 'avoid', label: 'Avoids obstacles', matches: (p) => p.filterFeatures.includes('avoid') },
  { id: 'mop', label: 'Washes its own mop', matches: (p) => p.filterFeatures.includes('mop') },
  { id: 'dust', label: 'Empties its own dust', matches: (p) => p.filterFeatures.includes('dust') },
];

/** Order of the comparison-table categories. */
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
