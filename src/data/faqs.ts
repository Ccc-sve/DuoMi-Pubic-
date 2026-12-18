import type { FaqItem } from '../types';

/**
 * Support-page FAQ. These questions and answers are written for this
 * coursework project. Answers stay general on purpose: DUOMI is a fictional
 * brand, so we do not invent official specifications, warranty periods or
 * policies that a real company would publish.
 */
export const FAQS: FaqItem[] = [
  {
    id: 'what-is-duomi',
    category: 'About the project',
    question: 'Is DUOMI a real brand? Can I really buy from this website?',
    answer:
      'DUOMI is a fictional brand created for the LEM313 Assignment 2 website project (Group 16). ' +
      'The website is a working simulation of an e-commerce experience: browsing, filtering, comparing, ' +
      'recommendations, the shopping cart and the checkout flow all actually function — but no real ' +
      'orders are taken, no payments are processed, and you should never enter real card details.',
  },
  {
    id: 'first-setup',
    category: 'Setup & app',
    question: 'How do I set up my DUOMI for the first time?',
    answer:
      'Place the charging dock against a wall with a little open space on both sides, plug it in and ' +
      'set your DUOMI on it to charge. Then download the DUOMI app and follow the in-app pairing guide. ' +
      'It will walk you through Wi-Fi setup, a quick tour of your home and your first cleaning run. ' +
      'The full steps are in the User Guide section on this page.',
  },
  {
    id: 'connect-app',
    category: 'Setup & app',
    question: 'How do I connect my DUOMI to the app?',
    answer:
      'Install the DUOMI app on your phone, create an account and tap "Add a device". Keep your phone ' +
      'on the same Wi-Fi network as the robot and follow the on-screen steps — the app will find your ' +
      'DUOMI and pair with it. Once connected you can start and pause cleaning, set schedules and watch ' +
      'the cleaning map fill in, from anywhere.',
  },
  {
    id: 'which-model',
    category: 'Choosing a model',
    question: 'Which DUOMI model should I choose?',
    answer:
      'That depends on your budget, your home and how hands-off you want to be. The LITE (RM499) covers ' +
      'basic cleaning with app control. The PRO (RM999) adds LiDAR navigation and obstacle avoidance. ' +
      'The ULTRA (RM1,999) adds AI navigation, automatic dust collection and automatic mop cleaning. ' +
      'For a personalised answer, try Smart Model Matching on the Compare Models page — it takes about a minute.',
  },
  {
    id: 'floors',
    category: 'Choosing a model',
    question: 'Can the DUOMI clean both carpets and hard floors?',
    answer:
      'DUOMI models are designed for everyday household floors such as tiles, hardwood and laminate, ' +
      'and they glide over low-pile rugs without trouble. For very thick carpets, tasselled rugs or ' +
      'raised thresholds, the User Guide has simple preparation tips — a minute of tidying helps every ' +
      'robot vacuum do its best work.',
  },
  {
    id: 'wifi',
    category: 'Setup & app',
    question: 'Does the DUOMI need Wi-Fi to work?',
    answer:
      'App control — scheduling, remote start, room targeting and the cleaning map — needs a home Wi-Fi ' +
      'connection. The Getting Started and Connecting to the App sections of the User Guide explain the ' +
      'setup, and the app will help you troubleshoot common connection issues.',
  },
  {
    id: 'obstacles',
    category: 'Everyday use',
    question: 'Will the robot avoid my cables, shoes and pet bowls?',
    answer:
      'The PRO and ULTRA include obstacle avoidance, and the ULTRA adds AI recognition to steer around ' +
      'everyday objects like cables, shoes and pet bowls. The LITE is a basic cleaner, so it does best ' +
      'on a reasonably tidy floor — a quick pick-up of loose cables before a run makes a big difference ' +
      'for any robot vacuum.',
  },
  {
    id: 'filter-care',
    category: 'Maintenance',
    question: 'How often should I clean or replace the filters?',
    answer:
      'As general care advice: check the filter every few weeks, tap out loose dust and rinse it when ' +
      'it looks dusty, letting it dry fully before use. Replace the filter when it stays grey after ' +
      'cleaning or no longer fits snugly. The Filter Maintenance section of the User Guide has the ' +
      'step-by-step routine.',
  },
  {
    id: 'mop-care',
    category: 'Maintenance',
    question: 'How do I maintain the mop?',
    answer:
      'On the ULTRA, the station cleans and dries the mop pad automatically after mopping runs, so you ' +
      'only need to check it occasionally and swap in a fresh pad when it wears. On models without a ' +
      'mop (LITE and PRO), there is nothing to maintain. The Mop Maintenance section of the User Guide ' +
      'covers the routine.',
  },
  {
    id: 'warranty',
    category: 'About the project',
    question: 'What warranty does DUOMI offer?',
    answer:
      'Because DUOMI is a fictional brand created for coursework, there is no official warranty. The ' +
      'Warranty section on this page explains what warranty information typically covers, so you can see ' +
      'how a real product page handles it. For any real purchase, always check the manufacturer\u2019s ' +
      'official warranty policy.',
  },
  {
    id: 'delivery',
    category: 'About the project',
    question: 'Do you deliver across Malaysia?',
    answer:
      'This is a simulated store, so no real delivery takes place. The checkout flow demonstrates what ' +
      'a Malaysian delivery experience would look like — a delivery address form, an order summary and ' +
      'an order confirmation — but it never creates a real order.',
  },
  {
    id: 'payment',
    category: 'About the project',
    question: 'Is payment really processed at checkout?',
    answer:
      'No. The checkout is a demonstration only: it shows an order summary and a confirmation screen, ' +
      'but no payment is collected and no real transaction happens. Please never enter real payment ' +
      'information on this website.',
  },
];
