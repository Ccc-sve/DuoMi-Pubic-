import type { ProductId, TechSection } from '../types';

/**
 * Smart Technology page structure. Titles, explanations, benefits and image
 * alt texts are translated via the i18n dictionaries (`tech.<id>.*`).
 */
export const TECH_SECTIONS: TechSection[] = [
  { id: 'ai', image: './images/tech-ai-route.png', modelIds: ['pro', 'ultra'] },
  { id: 'lidar', image: './images/tech-laser-map.jpg', modelIds: ['pro', 'ultra'] },
  { id: 'avoid', image: './images/tech-toys.jpg', modelIds: ['pro', 'ultra'] },
  { id: 'voice', image: './images/tech-phone-voice.png', modelIds: ['lite', 'pro', 'ultra'] },
  { id: 'floor', image: './images/tech-floors.jpg', modelIds: ['lite', 'pro', 'ultra'] },
  { id: 'dust', image: './images/tech-dustbag.jpg', modelIds: ['ultra'] },
  { id: 'mop', image: './images/tech-mopspill.jpg', modelIds: ['ultra'] },
];

/** Glossary entry ids shown under "Technical words, made simple." */
export const TECH_GLOSSARY_IDS = ['pa', 'mah', 'zone'];

/** Which models include a given technology (for the model chips). */
export function modelsFor(section: TechSection): ProductId[] {
  return section.modelIds;
}
