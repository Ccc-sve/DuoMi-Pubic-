import type { Review } from '../types';

/**
 * Customer reviews — structure only. Titles, texts, authors and locations
 * are translated via the i18n dictionaries (`review.<id>.*`).
 */
export const REVIEWS: Review[] = [
  { id: 'r1', productId: 'lite', rating: 4 },
  { id: 'r2', productId: 'lite', rating: 4 },
  { id: 'r3', productId: 'lite', rating: 4 },
  { id: 'r4', productId: 'pro', rating: 5 },
  { id: 'r5', productId: 'pro', rating: 5 },
  { id: 'r6', productId: 'pro', rating: 5 },
  { id: 'r7', productId: 'ultra', rating: 4 },
  { id: 'r8', productId: 'ultra', rating: 4 },
  { id: 'r9', productId: 'ultra', rating: 4 },
];

/** Average rating per product, computed from the reviews above. */
export function ratingSummary(): Record<string, { average: number; count: number }> {
  const summary: Record<string, { total: number; count: number }> = {};
  for (const review of REVIEWS) {
    const entry = (summary[review.productId] ??= { total: 0, count: 0 });
    entry.total += review.rating;
    entry.count += 1;
  }
  const result: Record<string, { average: number; count: number }> = {};
  for (const [id, entry] of Object.entries(summary)) {
    result[id] = { average: entry.total / entry.count, count: entry.count };
  }
  return result;
}
