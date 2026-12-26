import { describe, expect, it } from 'vitest';
import {
  COMPARISON_CATEGORIES,
  FEATURE_FILTERS,
  PRICE_FILTERS,
  PRODUCTS,
  formatRM,
  getProduct,
} from '../data/products';
import { translate, translateArray } from '../i18n';
import { filterProducts } from '../utils/filterProducts';

describe('product data consistency (specification §3 prices & features)', () => {
  it('uses exactly the three models with the required prices', () => {
    expect(PRODUCTS.map((p) => p.id)).toEqual(['lite', 'pro', 'ultra']);
    expect(PRODUCTS.map((p) => p.price)).toEqual([499, 999, 1999]);
  });

  it('formats Malaysian Ringgit prices with thousands separators', () => {
    expect(formatRM(499)).toBe('RM499');
    expect(formatRM(999)).toBe('RM999');
    expect(formatRM(1999)).toBe('RM1,999');
  });

  it('lists the required comparison categories', () => {
    expect(COMPARISON_CATEGORIES.map((c) => c.label)).toEqual([
      'cmp.navigation',
      'cmp.obstacle',
      'cmp.app',
      'cmp.dust',
      'cmp.mop',
    ]);
  });

  it('keeps the LITE limited to basic cleaning and app control', () => {
    const lite = getProduct('lite');
    expect(lite.specs).toEqual({
      navigation: 'Basic',
      obstacleAvoidance: '—',
      appControl: 'Yes',
      autoDustCollection: '—',
      autoMopCleaning: '—',
    });
  });

  it('gives the PRO LiDAR navigation and obstacle avoidance only', () => {
    const pro = getProduct('pro');
    expect(pro.specs.navigation).toBe('LiDAR');
    expect(pro.specs.obstacleAvoidance).toBe('Yes');
    expect(pro.specs.appControl).toBe('Yes');
    expect(pro.specs.autoDustCollection).toBe('—');
    expect(pro.specs.autoMopCleaning).toBe('—');
  });

  it('gives the ULTRA all features: AI + LiDAR, avoidance, dust and mop automation', () => {
    const ultra = getProduct('ultra');
    expect(ultra.specs.navigation).toBe('AI + LiDAR');
    expect(ultra.specs.obstacleAvoidance).toBe('Yes (AI)');
    expect(ultra.specs.appControl).toBe('Yes');
    expect(ultra.specs.autoDustCollection).toBe('Yes');
    expect(ultra.specs.autoMopCleaning).toBe('Yes');
  });

  it('gives every product an image and a rating', () => {
    for (const product of PRODUCTS) {
      expect(product.image).toMatch(/^\.\/images\//);
      expect(product.rating).toBeGreaterThanOrEqual(1);
      expect(product.rating).toBeLessThanOrEqual(5);
    }
  });

  it('provides translated copy for every product', () => {
    for (const product of PRODUCTS) {
      for (const lang of ['en', 'zh', 'ms'] as const) {
        expect(translate(lang, `product.${product.id}.tagline`)).not.toBe(`product.${product.id}.tagline`);
        expect(translateArray(lang, `product.${product.id}.features`).length).toBeGreaterThanOrEqual(2);
      }
    }
  });
});

describe('product search and filtering (specification §4)', () => {
  const all = () => filterProducts(PRODUCTS, { search: '', price: 'all', features: [] });

  it('returns every product without filters', () => {
    expect(all()).toHaveLength(3);
  });

  it('searches by keyword, e.g. "lidar"', () => {
    const results = filterProducts(PRODUCTS, { search: 'lidar', price: 'all', features: [] });
    expect(results.map((p) => p.id)).toEqual(['pro', 'ultra']);
  });

  it('searches case-insensitively across tags and features', () => {
    const results = filterProducts(PRODUCTS, { search: 'MOP', price: 'all', features: [] });
    expect(results.map((p) => p.id)).toEqual(['ultra']);
  });

  it('filters by price band "Below RM500"', () => {
    const results = filterProducts(PRODUCTS, { search: '', price: 'under500', features: [] });
    expect(results.map((p) => p.id)).toEqual(['lite']);
  });

  it('filters by price band "RM500 – RM1,000"', () => {
    const results = filterProducts(PRODUCTS, { search: '', price: 'mid', features: [] });
    expect(results.map((p) => p.id)).toEqual(['pro']);
  });

  it('filters by price band "Above RM1,000"', () => {
    const results = filterProducts(PRODUCTS, { search: '', price: 'over1000', features: [] });
    expect(results.map((p) => p.id)).toEqual(['ultra']);
  });

  it('filters by features with AND logic', () => {
    const results = filterProducts(PRODUCTS, { search: '', price: 'all', features: ['app', 'lidar'] });
    expect(results.map((p) => p.id)).toEqual(['pro', 'ultra']);
    const ultraOnly = filterProducts(PRODUCTS, { search: '', price: 'all', features: ['dust', 'mop'] });
    expect(ultraOnly.map((p) => p.id)).toEqual(['ultra']);
  });

  it('combines price and feature filters', () => {
    const results = filterProducts(PRODUCTS, { search: '', price: 'mid', features: ['lidar'] });
    expect(results.map((p) => p.id)).toEqual(['pro']);
  });

  it('returns an empty list when nothing matches', () => {
    expect(filterProducts(PRODUCTS, { search: 'espresso machine', price: 'all', features: [] })).toHaveLength(0);
  });

  it('exposes every filter the UI needs', () => {
    expect(PRICE_FILTERS.map((f) => f.id)).toEqual(['all', 'under500', 'mid', 'over1000']);
    expect(FEATURE_FILTERS.map((f) => f.id)).toEqual(['app', 'lidar', 'avoid', 'mop', 'dust']);
  });
});
