import type { FaqItem } from '../types';

/**
 * Support-page FAQ. Answers follow the approved design copy: delivery costs
 * RM12 (free when you spend RM200 or more), warranty 24/12/30 months, and
 * contact details hello@duomi.com / +60 3-0123 4567.
 */
export const FAQS: FaqItem[] = [
  {
    id: 'what-is-duomi',
    category: 'About Duomi',
    question: 'What is Duomi?',
    answer:
      'Duomi is an online shop for robot vacuum cleaners. We put the products, the ' +
      'specifications and the comparison tools in one simple place, so you can browse, ' +
      'compare and shop with confidence.',
  },
  {
    id: 'first-setup',
    category: 'Setup & app',
    question: 'How do I set up my Duomi for the first time?',
    answer:
      'Follow the six steps in the user guide on this page: place the dock, charge the robot, ' +
      'clear the floor, connect the app, run the first clean and set a schedule. It takes ' +
      'about fifteen minutes from unboxing to the first run.',
  },
  {
    id: 'connect-app',
    category: 'Setup & app',
    question: 'How do I connect my Duomi to the app?',
    answer:
      'Download the Duomi app, create an account and tap "Add a device". Keep your phone ' +
      'on the same Wi-Fi network as the robot and follow the on-screen steps. Once paired, ' +
      'you can start and pause cleaning, set schedules and watch the map fill in from anywhere.',
  },
  {
    id: 'which-model',
    category: 'Choosing a model',
    question: 'Which Duomi is best for me?',
    answer:
      'It depends on your home and how hands-off you want to be. The LITE (RM499) covers the ' +
      'basics with app control and schedules. The PRO (RM999) adds a LiDAR map and obstacle ' +
      'avoidance. The ULTRA (RM1,999) vacuums and mops, then empties its own dust and washes ' +
      'its own mop. For a personalised answer, try Smart Model Matching on the Compare models page.',
  },
  {
    id: 'wifi',
    category: 'Setup & app',
    question: 'Can I use it without Wi-Fi?',
    answer:
      'You can start a quick clean from the button on the robot without Wi-Fi. App control — ' +
      'schedules, room selection, maps and voice control — needs a home Wi-Fi connection.',
  },
  {
    id: 'obstacles',
    category: 'Everyday use',
    question: 'Will it avoid my cables, shoes and pet bowls?',
    answer:
      'The PRO and ULTRA see everyday objects and steer around them, and the ULTRA adds AI ' +
      'recognition. The LITE is a basic cleaner, so it does best on a reasonably tidy floor — ' +
      'a quick pick-up of loose cables before a run helps any robot do its best work.',
  },
  {
    id: 'filter-care',
    category: 'Maintenance',
    question: 'When should I replace the filters and brushes?',
    answer:
      'As a general guide: side brushes every 3–6 months, the main brush every 6–12 months, ' +
      'washable filters every 6 months, mop pads every 3 months, and dock dust bags about ' +
      'every 60 days. The maintenance schedule in the user guide keeps track of it for you.',
  },
  {
    id: 'spare-parts',
    category: 'Maintenance',
    question: 'Can I order spare parts?',
    answer:
      'Yes. Our spare parts range covers every model: side brushes, the main brush, washable ' +
      'filters, dock dust bags and mop pads. Each part lists which models it fits and how ' +
      'often to replace it.',
  },
  {
    id: 'delivery',
    category: 'Order & delivery',
    question: 'How much is delivery?',
    answer:
      'Delivery costs RM12, and it is free when you spend RM200 or more. We deliver across ' +
      'Peninsular and East Malaysia.',
  },
  {
    id: 'payment',
    category: 'Order & delivery',
    question: 'Can I pay by card?',
    answer:
      'Yes. At checkout you can pay by credit or debit card, online banking or e-wallet. ' +
      'Payment is collected securely when you place your order.',
  },
  {
    id: 'warranty',
    category: 'Warranty',
    question: 'What warranty does Duomi offer?',
    answer:
      'The robot is covered for 24 months and the battery for 12 months. Mop pads, brushes ' +
      'and other wear parts are covered for 30 days. Coverage starts on the day of delivery, ' +
      'and the warranty section on this page explains how to claim and your rights.',
  },
  {
    id: 'how-often',
    category: 'Everyday use',
    question: 'How often should I run my Duomi?',
    answer:
      'That is up to you. Most people set a schedule — daily for busy homes with pets, or a ' +
      'few times a week for quieter ones. Pick the days and times in the app, and Duomi ' +
      'starts by itself.',
  },
];
