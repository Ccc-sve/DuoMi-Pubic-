import type { Review } from '../types';

/**
 * Simulated customer reviews for the coursework project.
 *
 * IMPORTANT: none of these reviews are genuine. They are clearly labelled
 * examples written to demonstrate how a reviews section works. The names,
 * locations and experiences are fictional. Do not present them as real
 * testimonials anywhere in the project.
 */
export const REVIEWS_DISCLAIMER =
  'All reviews on this page are simulated examples created for the LEM313 coursework project. ' +
  'They are not genuine customer testimonials.';

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    productId: 'lite',
    author: 'Aiman R.',
    location: 'Kuala Lumpur',
    rating: 5,
    title: 'Perfect for our condo',
    text:
      'We live in a small condo and honestly just wanted something that keeps the daily dust down ' +
      'without costing a fortune. The LITE does exactly that. I set a schedule in the app and it just ' +
      'quietly does its job while we are at work.',
  },
  {
    id: 'r2',
    productId: 'lite',
    author: 'Siti N.',
    location: 'Ipoh',
    rating: 4,
    title: 'Great little helper for the price',
    text:
      'For RM499 I was not expecting much, but it surprised me. It handles our living room and kitchen ' +
      'every day. It does bump into chair legs sometimes, so we tidy up a little before a run — a fair ' +
      'trade for the price.',
  },
  {
    id: 'r3',
    productId: 'pro',
    author: 'Jia Wei L.',
    location: 'Penang',
    rating: 5,
    title: 'Navigates our whole floor in tidy rows',
    text:
      'The LiDAR mapping is the real deal. It learned our flat in one run and now cleans in straight, ' +
      'orderly rows instead of bouncing around randomly. It finishes faster than our old vacuum robot ' +
      'and misses far fewer spots.',
  },
  {
    id: 'r4',
    productId: 'pro',
    author: 'Priya K.',
    location: 'Johor Bahru',
    rating: 5,
    title: 'No more crashing into things',
    text:
      'We have two kids and a house full of toys and cables. The obstacle avoidance on the PRO is ' +
      'impressive — it slows down, goes around and keeps cleaning. I no longer have to rescue it from ' +
      'under the sofa every evening.',
  },
  {
    id: 'r5',
    productId: 'ultra',
    author: 'Daniel T.',
    location: 'Kota Kinabalu',
    rating: 5,
    title: 'I forget it exists (in a good way)',
    text:
      'The ULTRA empties its own dust bin and washes its own mop, so my only job is topping up the ' +
      'water tank now and then. I set it to clean every morning and genuinely forget it is there. ' +
      'That is exactly what I paid for.',
  },
  {
    id: 'r6',
    productId: 'ultra',
    author: 'Hui Min C.',
    location: 'Kuching',
    rating: 4,
    title: 'Worth it for a busy family',
    text:
      'It is the most expensive model and we thought hard about it, but with two working parents and a ' +
      'dog, the automatic dust collection is a lifesaver. I would love even longer between water ' +
      'refills, but overall we are very happy.',
  },
];

/** Average rating per product, computed from the simulated reviews. */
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
