import type { ProductId, TechSection } from '../types';

/**
 * Smart Technology page content. Each section explains one technology in
 * beginner-friendly language, lists practical benefits and names the models
 * that include it. Model lists mirror the product data exactly — nothing here
 * invents extra specifications.
 */
export const TECH_SECTIONS: TechSection[] = [
  {
    id: 'smart-navigation',
    kicker: 'The basics',
    title: 'Smart Navigation',
    image: './images/tech-navigation.svg',
    alt: 'Illustration of a floor plan with a cleaning path drawn across the rooms',
    explain:
      'Every DUOMI uses sensors to understand where it is and where it has already cleaned. ' +
      'Instead of driving in random circles, it works through your home room by room and knows ' +
      'when to head back to its dock. It is the difference between a toy car and an actual cleaner.',
    benefits: [
      'Cleans methodically instead of wandering at random',
      'Covers the whole floor, not just the open middle',
      'Finds its way back to the dock to recharge',
    ],
    modelIds: ['lite', 'pro', 'ultra'],
  },
  {
    id: 'lidar',
    kicker: 'How it sees',
    title: 'LiDAR Navigation',
    image: './images/tech-lidar.svg',
    alt: 'Top-down illustration of a robot vacuum sending laser beams around a room to map the walls',
    explain:
      'LiDAR works like a lighthouse in reverse: the robot spins a laser and measures how long each ' +
      'beam takes to bounce back from your walls and furniture. From those measurements it draws an ' +
      'accurate map of your home, then cleans in neat, efficient rows — even in the dark.',
    benefits: [
      'Builds an accurate map of your home in one run',
      'Cleans in tidy rows, missing fewer spots',
      'Works reliably even in low light',
    ],
    modelIds: ['pro', 'ultra'],
  },
  {
    id: 'ai-avoid',
    kicker: 'How it thinks',
    title: 'AI Obstacle Avoidance',
    image: './images/tech-ai.svg',
    alt: 'Illustration of a robot vacuum detecting a shoe, a cable and a pet bowl and steering around them',
    explain:
      'Obstacle avoidance helps the robot spot things on the floor and steer around them instead of ' +
      'pushing them along. The ULTRA adds AI recognition on top, so it can tell a cable from a sock ' +
      'and react accordingly — fewer rescues, fewer scratches on your furniture.',
    benefits: [
      'Avoids cables, shoes and pet bowls without getting stuck',
      'Protects furniture legs from repeated bumps',
      'Cleans confidently even when the floor is a little busy',
    ],
    modelIds: ['pro', 'ultra'],
  },
  {
    id: 'app',
    kicker: 'Control in your pocket',
    title: 'App Control',
    image: './images/tech-app.svg',
    alt: 'Illustration of a phone showing the DUOMI app with a cleaning map and schedule',
    explain:
      'The DUOMI app turns your phone into a remote control. Start a clean from the office, set a ' +
      'schedule that suits your week, send the robot to one specific room or check the cleaning ' +
      'history after a run. All three models include it — no subscriptions, no extra fees.',
    benefits: [
      'Start, pause and schedule cleaning from anywhere',
      'Send the robot to a specific room or zone',
      'See what was cleaned and when, at a glance',
    ],
    modelIds: ['lite', 'pro', 'ultra'],
  },
  {
    id: 'auto-dust',
    kicker: 'Hands-off by design',
    title: 'Automatic Dust Collection',
    image: './images/tech-dust.svg',
    alt: 'Cutaway illustration of a robot docked at a station that draws dust up into a sealed bag',
    explain:
      'After each run, the ULTRA docks and a strong airflow draws the dust from the robot into a ' +
      'sealed bag inside its station. You empty a bag every few weeks instead of a bin every day — ' +
      'and the dust stays sealed, which is kinder to anyone with allergies.',
    benefits: [
      'No more emptying the dust bin after every run',
      'Dust stays sealed in a bag — less mess, less sneezing',
      'Only occasional maintenance instead of daily upkeep',
    ],
    modelIds: ['ultra'],
  },
  {
    id: 'auto-mop',
    kicker: 'Clean floors, clean mop',
    title: 'Automatic Mop Cleaning',
    image: './images/tech-mop.svg',
    alt: 'Illustration of a mop pad being rinsed by water jets inside a cleaning station',
    explain:
      'Mopping with a dirty pad just spreads dirt around. The ULTRA solves this: its station rinses ' +
      'the mop pad with clean water during the run and washes and dries it afterwards. You get truly ' +
      'clean floors, and you never touch a dirty mop.',
    benefits: [
      'Washes and dries the mop pad automatically',
      'Cleans with fresh water instead of dirty water',
      'No handling of dirty mop pads after cleaning',
    ],
    modelIds: ['ultra'],
  },
];

/** Which models include a given technology (for the model chips). */
export function modelsFor(section: TechSection): ProductId[] {
  return section.modelIds;
}
