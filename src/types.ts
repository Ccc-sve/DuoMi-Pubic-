/**
 * Shared types for the DUOMI store.
 *
 * DUOMI is a fictional brand created for the LEM313 Assignment 2
 * website project (Group 16). Product data below is the single source
 * of truth used by every page, so prices and features always match.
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
  tagline: string;
  /** Price in Malaysian Ringgit. */
  price: number;
  shortDescription: string;
  description: string;
  keyFeatures: string[];
  specs: ProductSpecs;
  /** Extra words the product search should match. */
  searchTags: string[];
  /** Ids of the feature filters this product matches (see FEATURE_FILTERS). */
  filterFeatures: string[];
  /** Short "best for" label used on recommendation cards. */
  bestFor: string;
  image: string;
  accent: 'lite' | 'pro' | 'ultra';
  /** Illustrative rating computed from the simulated reviews in data/reviews.ts. */
  rating: number;
}

export interface CartItem {
  productId: ProductId;
  quantity: number;
}

export interface Review {
  id: string;
  productId: ProductId;
  author: string;
  location: string;
  rating: number;
  title: string;
  text: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface TechSection {
  id: string;
  kicker: string;
  title: string;
  image: string;
  alt: string;
  explain: string;
  benefits: string[];
  modelIds: ProductId[];
}
