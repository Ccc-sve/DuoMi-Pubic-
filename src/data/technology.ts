import type { ProductId, TechSection } from '../types';

/**
 * Smart Technology page content. Each section explains one technology in
 * plain language, lists practical benefits and names the models that
 * include it. Titles and imagery follow the approved design.
 */
export const TECH_SECTIONS: TechSection[] = [
  {
    id: 'ai-navigation',
    kicker: 'AI navigation',
    title: 'Draws its own floor plan.',
    image: './images/tech-ai-route.png',
    alt: 'A Duomi robot drawing a floor plan of a home as it cleans',
    explain:
      'The robot scans each room and draws a map you can see in the app. ' +
      'It knows where it has cleaned, where the furniture is, and the quickest ' +
      'way to cover the rest of the floor.',
    benefits: [
      'Builds a live map of your home in the app',
      'Cleans methodically instead of wandering',
      'Finds its own way back to the dock to recharge',
    ],
    modelIds: ['pro', 'ultra'],
  },
  {
    id: 'lidar',
    kicker: 'LiDAR',
    title: 'LiDAR, in a few words.',
    image: './images/tech-laser-map.jpg',
    alt: 'A robot vacuum mapping a room with a laser',
    explain:
      'A spinning laser measures the distance to your walls and furniture, ' +
      'and turns those measurements into an accurate map. The robot then cleans ' +
      'in neat rows — even in low light.',
    benefits: [
      'Maps your home accurately in a single run',
      'Cleans in tidy rows and misses fewer spots',
      'Works reliably when the lights are off',
    ],
    modelIds: ['pro', 'ultra'],
  },
  {
    id: 'obstacle-avoidance',
    kicker: 'Obstacle avoidance',
    title: 'Sees the toy. Skips the sock.',
    image: './images/tech-toys.jpg',
    alt: 'A robot vacuum steering around children\u2019s toys on the floor',
    explain:
      'Cameras and sensors spot everyday objects on the floor and steer around ' +
      'them instead of pushing them along. Fewer rescues, fewer scratches, ' +
      'and one less thing to tidy before every run.',
    benefits: [
      'Avoids toys, shoes and cables without getting stuck',
      'Protects furniture legs from repeated bumps',
      'Keeps cleaning even when the floor is a little busy',
    ],
    modelIds: ['pro', 'ultra'],
  },
  {
    id: 'app-voice',
    kicker: 'App and voice control',
    title: 'Say it or tap it.',
    image: './images/tech-phone-voice.png',
    alt: 'A phone showing the Duomi app next to a voice assistant',
    explain:
      'Start a clean from the app, set a schedule, or just ask your voice ' +
      'assistant. Send the robot to one room after dinner, or check the ' +
      'cleaning map while you are out.',
    benefits: [
      'Start, pause and schedule cleaning from anywhere',
      'Send the robot to a specific room or zone',
      'Works with your voice assistant',
    ],
    modelIds: ['lite', 'pro', 'ultra'],
  },
  {
    id: 'multi-surface',
    kicker: 'Multi-surface adaptability',
    title: 'Changes with your floor.',
    image: './images/tech-floors.jpg',
    alt: 'A robot vacuum moving from tiles onto a rug',
    explain:
      'Tiles, hardwood, laminate or a low rug — Duomi adjusts as it goes, ' +
      'boosting power on rugs and keeping the mop up where it should stay dry.',
    benefits: [
      'Moves between hard floors and rugs without help',
      'Adds extra suction where the floor needs it',
      'Keeps rugs dry while it mops',
    ],
    modelIds: ['lite', 'pro', 'ultra'],
  },
  {
    id: 'auto-dust',
    kicker: 'Self-cleaning dock',
    title: 'Empties itself for up to 60 days.',
    image: './images/tech-dustbag.jpg',
    alt: 'A Duomi ULTRA docked at its station with a dust bag',
    explain:
      'After each run, the ULTRA docks and empties its own dust into a sealed ' +
      'bag inside the station. You change a bag every couple of months ' +
      'instead of emptying a bin every day.',
    benefits: [
      'No more emptying the dust bin after every run',
      'Dust stays sealed in a bag — less mess',
      'Only occasional maintenance instead of daily upkeep',
    ],
    modelIds: ['ultra'],
  },
  {
    id: 'auto-mop',
    kicker: 'Automatic mop cleaning',
    title: 'A fresh mop for every clean.',
    image: './images/tech-mopspill.jpg',
    alt: 'A robot vacuum mopping a spill on a tiled floor',
    explain:
      'Mopping with a dirty pad just spreads dirt around. The ULTRA\u2019s dock ' +
      'rinses the mop pad with clean water as it works and washes it when the ' +
      'job is done.',
    benefits: [
      'Washes and dries the mop pad automatically',
      'Cleans with fresh water, not dirty water',
      'No handling of dirty mop pads after cleaning',
    ],
    modelIds: ['ultra'],
  },
];

/** Plain-English glossary shown under "Technical words, made simple." */
export const TECH_GLOSSARY: { term: string; definition: string }[] = [
  {
    term: 'Pa (pascal)',
    definition: 'A unit of suction power. More pascals mean stronger pick-up — the ULTRA reaches 8,000 Pa.',
  },
  {
    term: 'mAh (milliamp hour)',
    definition: 'A measure of battery capacity. More mAh means a longer run between charges.',
  },
  {
    term: 'No-go zones',
    definition: 'Areas you mark in the app — pet bowls, cables, a kid\u2019s play corner — that the robot will skip.',
  },
];

/** Which models include a given technology (for the model chips). */
export function modelsFor(section: TechSection): ProductId[] {
  return section.modelIds;
}
