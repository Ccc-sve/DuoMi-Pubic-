/**
 * Shared types for the Duomi store.
 * User-facing text lives in the i18n dictionaries (src/i18n/*.ts); the data
 * files keep only structure so every string can be translated.
 */

export type ProductId = 'lite' | 'pro' | 'ultra';

export interface ProductSpecs {
  /** Human-readable table value, e.g. "LiDAR" or "—" */
  navigation: string;
  obstacleAvoidance: string;
  appControl: string;
  autoDustCollection: string;
  autoMopCleaning: string;
}

export interface Product {
  id: ProductId;
  name: string;
  /** Price in Malaysian Ringgit. */
  price: number;
  specs: ProductSpecs;
  /** Ids of the feature filters this product matches (see FEATURE_FILTERS). */
  filterFeatures: string[];
  image: string;
  accent: 'lite' | 'pro' | 'ultra';
  rating: number;
}

export interface CartItem {
  productId: ProductId;
  quantity: number;
}

export interface Review {
  id: string;
  productId: ProductId;
  rating: number;
}

export interface FaqItem {
  id: string;
}

export interface TechSection {
  id: string;
  image: string;
  modelIds: ProductId[];
}

/** Structured recommendation reasons — translated at render time. */
export interface Reason {
  key: string;
  params?: Record<string, string>;
}

export interface MatchedAnswer {
  questionId: string;
  answerValue: string;
  favours: ProductId | 'none';
}
