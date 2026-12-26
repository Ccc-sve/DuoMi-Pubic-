import type { Product } from '../types';
import { FEATURE_FILTERS, PRICE_FILTERS } from '../data/products';
import { translate, translateArray } from '../i18n';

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
 * Pure filter used by the Our products page (and covered by unit tests).
 * - search: matches the product's name plus its tagline, short description,
 *   full description and feature list in EVERY language, so users can search
 *   in English, Chinese or Malay.
 * - price: exactly one PRICE_FILTERS id
 * - features: ALL selected feature filters must match (AND logic)
 */
export function filterProducts(products: Product[], state: FilterState): Product[] {
  const query = normalise(state.search);

  return products.filter((product) => {
    if (query.length > 0) {
      const parts: string[] = [product.name];
      for (const lang of ['en', 'zh', 'ms'] as const) {
        parts.push(
          translate(lang, `product.${product.id}.tagline`),
          translate(lang, `product.${product.id}.short`),
          translate(lang, `product.${product.id}.description`),
          ...translateArray(lang, `product.${product.id}.features`)
        );
      }
      if (!normalise(parts.join(' ')).includes(query)) return false;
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
