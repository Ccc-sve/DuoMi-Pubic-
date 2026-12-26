import type { Product, ProductId } from '../types';

/**
 * Duomi product catalogue — structure only. Names, prices, feature lists and
 * descriptions are translated via the i18n dictionaries
 * (`product.<id>.tagline`, `.short`, `.description`, `.features`).
 */
export const PRODUCTS: Product[] = [
  {
    id: 'lite',
    name: 'Duomi LITE',
    price: 499,
    specs: {
      navigation: 'Basic',
      obstacleAvoidance: '—',
      appControl: 'Yes',
      autoDustCollection: '—',
      autoMopCleaning: '—',
    },
    filterFeatures: ['app'],
    image: './images/product-lite.png',
    accent: 'lite',
    rating: 4.0,
  },
  {
    id: 'pro',
    name: 'Duomi PRO',
    price: 999,
    specs: {
      navigation: 'LiDAR',
      obstacleAvoidance: 'Yes',
      appControl: 'Yes',
      autoDustCollection: '—',
      autoMopCleaning: '—',
    },
    filterFeatures: ['app', 'lidar', 'avoid'],
    image: './images/product-pro.png',
    accent: 'pro',
    rating: 4.7,
  },
  {
    id: 'ultra',
    name: 'Duomi ULTRA',
    price: 1999,
    specs: {
      navigation: 'AI + LiDAR',
      obstacleAvoidance: 'Yes (AI)',
      appControl: 'Yes',
      autoDustCollection: 'Yes',
      autoMopCleaning: 'Yes',
    },
    filterFeatures: ['app', 'lidar', 'avoid', 'dust', 'mop'],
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
  { id: 'all', label: 'price.all', test: () => true },
  { id: 'under500', label: 'price.under500', test: (p) => p < 500 },
  { id: 'mid', label: 'price.mid', test: (p) => p >= 500 && p <= 1000 },
  { id: 'over1000', label: 'price.over1000', test: (p) => p > 1000 },
];

export interface FeatureFilter {
  id: string;
  label: string;
  matches: (product: Product) => boolean;
}

export const FEATURE_FILTERS: FeatureFilter[] = [
  { id: 'app', label: 'feature.app', matches: (p) => p.filterFeatures.includes('app') },
  { id: 'lidar', label: 'feature.lidar', matches: (p) => p.filterFeatures.includes('lidar') },
  { id: 'avoid', label: 'feature.avoid', matches: (p) => p.filterFeatures.includes('avoid') },
  { id: 'mop', label: 'feature.mop', matches: (p) => p.filterFeatures.includes('mop') },
  { id: 'dust', label: 'feature.dust', matches: (p) => p.filterFeatures.includes('dust') },
];

/** Order of the comparison-table categories. */
export const COMPARISON_CATEGORIES: {
  key: keyof Product['specs'];
  label: string;
}[] = [
  { key: 'navigation', label: 'cmp.navigation' },
  { key: 'obstacleAvoidance', label: 'cmp.obstacle' },
  { key: 'appControl', label: 'cmp.app' },
  { key: 'autoDustCollection', label: 'cmp.dust' },
  { key: 'autoMopCleaning', label: 'cmp.mop' },
];
