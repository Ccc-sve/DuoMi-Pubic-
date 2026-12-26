import type { Review } from '../types';

/**
 * Customer reviews, following the approved design copy: one review card per
 * household type, with the model, rating and home description.
 */
export const REVIEWS: Review[] = [
  {
    id: 'r1',
    productId: 'lite',
    author: 'Working couple',
    location: '680 sq ft flat',
    rating: 4,
    title: 'Does the dust.',
    text:
      'It starts after we leave for work, and the floor is clear when we get back. ' +
      'It misses the corner behind the TV cabinet now and then.',
  },
  {
    id: 'r2',
    productId: 'lite',
    author: 'Retired couple',
    location: '700 sq ft flat',
    rating: 4,
    title: 'One button and a schedule.',
    text:
      'That was all we wanted. Our son set it up on his phone, and we haven\u2019t ' +
      'touched the settings since.',
  },
  {
    id: 'r3',
    productId: 'lite',
    author: 'Four students',
    location: 'Shared flat',
    rating: 4,
    title: 'Pick up your cables first.',
    text:
      'It cleans well when the floor is clear. Ours rarely gets stuck, though it did ' +
      'stop on a phone charger twice in the first week.',
  },
  {
    id: 'r4',
    productId: 'pro',
    author: 'Family with two children',
    location: '1,200 sq ft',
    rating: 5,
    title: 'Steers around the toys.',
    text:
      'It slows down near the building blocks and goes round them. We still pick up ' +
      'the tiny pieces — it can miss those.',
  },
  {
    id: 'r5',
    productId: 'pro',
    author: 'Working adult',
    location: '950 sq ft condominium',
    rating: 5,
    title: 'Room by room is the best part.',
    text:
      'I send it to the kitchen after dinner and leave the bedroom for Saturday. ' +
      'I do wish it could mop.',
  },
  {
    id: 'r6',
    productId: 'pro',
    author: 'Homeowner',
    location: '1,350 sq ft terrace house',
    rating: 5,
    title: 'Learned the house in one evening.',
    text:
      'The map was right after the first run. I drew a no-go zone around the pet ' +
      'bowls, and it stays out.',
  },
  {
    id: 'r7',
    productId: 'ultra',
    author: 'Couple with a cat',
    location: '1,500 sq ft',
    rating: 4,
    title: 'I stopped thinking about the floor.',
    text:
      'The dock empties it, so I change the bag every couple of months. Cat hair ' +
      'no longer collects under the sofa.',
  },
  {
    id: 'r8',
    productId: 'ultra',
    author: 'Family of five',
    location: '1,900 sq ft',
    rating: 4,
    title: 'Good on spills, but a large dock.',
    text:
      'It lifted dried juice from the tiles in two passes. Measure your space first, ' +
      'because the dock needs a proper corner.',
  },
  {
    id: 'r9',
    productId: 'ultra',
    author: 'Homeowner',
    location: '1,600 sq ft',
    rating: 4,
    title: 'Worth it if you hate mopping.',
    text:
      'Emptying is loud for about fifteen seconds. I set it to do that after nine in ' +
      'the morning, and the problem went away.',
  },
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
