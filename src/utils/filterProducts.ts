import type { Product } from '../types';
import { FEATURE_FILTERS, PRICE_FILTERS } from '../data/products';

export interface FilterState {
  search: string;
  price: string;
  features: string[];
}

/** Normalise text for forgiving search matching. */
export function normalise(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

/**
 * Pure filter used by the Our Products page (and covered by unit tests).
 * - search: matches name, tagline, description, features and search tags
 * - price: exactly one PRICE_FILTERS id
 * - features: ALL selected feature filters must match (AND logic)
 */
export function filterProducts(products: Product[], state: FilterState): Product[] {
  const query = normalise(state.search);

  return products.filter((product) => {
    if (query.length > 0) {
      const haystack = normalise(
        [
          product.name,
          product.tagline,
          product.shortDescription,
          product.description,
          ...product.keyFeatures,
          ...product.searchTags,
        ].join(' ')
      );
      if (!haystack.includes(query)) return false;
    }

    const priceFilter = PRICE_FILTERS.find((f) => f.id === state.price);
    if (priceFilter && !priceFilter.test(product.price)) return false;

    for (const id of state.features) {
      const feature = FEATURE_FILTERS.find((f) => f.id === id);
      if (feature && !feature.matches(product)) return false;
    }

    return true;
  });
}
