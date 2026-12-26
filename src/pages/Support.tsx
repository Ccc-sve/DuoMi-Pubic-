import { Link } from 'react-router-dom';
import { FAQS } from '../data/faqs';
import { FAQAccordion } from '../components/FAQAccordion';
import { SectionHeading } from '../components/SectionHeading';
import { Icon } from '../components/Icons';
import type { IconName } from '../components/Icons';
import { sectionLink } from '../components/ScrollToTop';

interface GuideStep {
  id: string;
  icon: IconName;
  title: string;
  intro: string;
  steps: string[];
}

const USER_GUIDE: GuideStep[] = [
  {
    id: 'getting-started',
    icon: 'bot',
    title: 'Getting Started',
    intro: 'From box to first clean in about fifteen minutes.',
    steps: [
      'Unbox your DUOMI and remove all protective films from the sensors and brushes.',
      'Place the dock against a wall with open space on both sides, plug it in, and park the robot on it to charge.',
      'Clear the floor of loose cables and small objects for the first run.',
      'Press start (or use the app) and let the robot explore — the first run builds its picture of your home.',
    ],
  },
  {
    id: 'connecting-app',
    icon: 'wifi',
    title: 'Connecting to the App',
    intro: 'One phone, full control of your cleaning.',
    steps: [
      'Download the DUOMI app and create your account.',
      'Tap “Add a device” and keep your phone on the same Wi-Fi network as the robot.',
      'Follow the on-screen pairing steps until the robot appears in your device list.',
      'Check the live map fills in during the next clean — that means it is working.',
    ],
  },
  {
    id: 'daily-cleaning',
    icon: 'zap',
    title: 'Daily Cleaning',
    intro: 'Small habits that keep every run smooth.',
    steps: [
      'Set a schedule in the app that suits your routine — many owners clean while they are out.',
      'Do a quick floor check: cables, socks and pet toys are the usual suspects.',
      'After the run, glance at the cleaning map in the app to spot any skipped corners.',
      'Empty the dust bin after each run on the LITE and PRO (the ULTRA does this itself).',
    ],
  },
  {
    id: 'filter-maintenance',
    icon: 'wrench',
    title: 'Filter Maintenance',
    intro: 'A clean filter keeps suction strong and air fresh.',
    steps: [
      'Every few weeks, remove the filter and tap out loose dust over a bin.',
      'Rinse it under cool water when it looks dusty, and let it dry completely before refitting.',
      'Replace the filter when it stays grey after cleaning or no longer fits snugly.',
      'Only ever refit a dry filter — moisture can damage the robot.',
    ],
  },
  {
    id: 'mop-maintenance',
    icon: 'refresh',
    title: 'Mop Maintenance',
    intro: 'Only the ULTRA mops — and it mostly maintains itself.',
    steps: [
      'Top up the clean-water tank and empty the dirty-water tank when prompted.',
      'The station washes and dries the mop pad automatically after mopping runs.',
      'Check the pad every few weeks and swap in a fresh one when it looks worn.',
      'On the LITE and PRO there is no mop, so there is nothing to maintain here.',
    ],
  },
];

const WARRANTY_BLOCKS = [
  {
    icon: 'info' as IconName,
    title: 'General warranty information',
    body: [
      'DUOMI is a fictional brand created for the LEM313 Assignment 2 project, so no official warranty exists. This section is included to show how a real product page presents warranty information.',
      'A typical warranty for a robot vacuum covers manufacturing defects for a stated period from the purchase date — always check the manufacturer\u2019s official policy when buying a real product.',
    ],
  },
  {
    icon: 'shield' as IconName,
    title: 'Product care',
    body: [
      'Keep the dock and sensors clean, and wipe the robot body with a soft dry cloth — never submerge it in water.',
      'Use the robot regularly: like many devices with batteries, it is happiest when used and recharged routinely.',
      'Store the robot on its dock in a dry, room-temperature spot when not in use.',
    ],
  },
  {
    icon: 'wrench' as IconName,
    title: 'Maintenance advice',
    body: [
      'Follow the filter and mop routines in the User Guide above — they are the two things that affect cleaning performance most.',
      'Check the brushes for tangled hair every month and remove it gently by hand.',
      'If cleaning performance drops, clean the sensors and filter before assuming anything is broken.',
    ],
  },
  {
    icon: 'message' as IconName,
    title: 'Support enquiry instructions',
    body: [
      'For this project, “support” means our demonstration contact form on the About Us & Contact page.',
      'Tell us which model you are asking about, describe the situation step by step, and mention what you have already tried — that is exactly the information a real support team would need.',
    ],
  },
];

export function Support() {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">Support</p>
          <h1>Help for every step of ownership</h1>
          <p className="page-head__lede">
            A practical user guide, an honest FAQ and care advice — written for beginners, useful
            for everyone.
          </p>
        </div>
      </header>

      {/* ------------------------------------------------ user guide */}
      <section className="section" aria-labelledby="user-guide">
        <div className="container">
          <SectionHeading
            center
            id="user-guide"
            kicker="User guide"
            title="From unboxing to everyday routine"
            lede="Five short guides cover everything a new owner needs. No manual-speak, just steps."
          />
          <div className="guide-grid">
            {USER_GUIDE.map((guide) => (
              <article className="guide-card" key={guide.id} id={guide.id}>
                <span className="guide-card__icon">
                  <Icon name={guide.icon} size={24} />
                </span>
                <h3>{guide.title}</h3>
                <p className="guide-card__intro">{guide.intro}</p>
                <ol className="guide-card__steps">
                  {guide.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>

          <div className="photo-strip" role="group" aria-label="Real robot vacuums up close">
            <figure className="photo-strip__item">
              <img
                src="./images/photo-dock.jpg"
                alt="A real robot vacuum cleaner resting on its charging dock"
                loading="lazy"
              />
              <figcaption>
                A robot vacuum on its charging dock. Photo:{' '}
                <a href="https://www.flickr.com/people/16105436@N00" target="_blank" rel="noreferrer">
                  Kai Hendry
                </a>{' '}
                ·{' '}
                <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">
                  CC BY 2.0
                </a>{' '}
                · via Wikimedia Commons
              </figcaption>
            </figure>
            <figure className="photo-strip__item">
              <img
                src="./images/photo-underside.jpg"
                alt="The underside of a real robot vacuum showing the brushes and filter area"
                loading="lazy"
              />
              <figcaption>
                The brushes and filter area under a robot vacuum. Photo:{' '}
                <a href="https://commons.wikimedia.org/wiki/User:Piperpet" target="_blank" rel="noreferrer">
                  Piperpet
                </a>{' '}
                ·{' '}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
                  CC BY-SA 4.0
                </a>{' '}
                · via Wikimedia Commons
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ FAQ */}
      <section className="section section-alt" aria-labelledby="faq">
        <div className="container container--narrow">
          <SectionHeading
            center
            id="faq"
            kicker="FAQ"
            title="Questions we hear the most"
            lede="Tap a question to open the answer. Still stuck? Use the contact form on the About Us & Contact page."
          />
          <FAQAccordion items={FAQS} defaultOpenId="what-is-duomi" />
        </div>
      </section>

      {/* ------------------------------------------------ warranty */}
      <section className="section" aria-labelledby="warranty">
        <div className="container">
          <SectionHeading
            center
            id="warranty"
            kicker="Warranty & care"
            title="Keeping your DUOMI happy"
            lede="Care advice that applies to any robot vacuum — and an honest note about warranties."
          />
          <div className="grid-2">
            {WARRANTY_BLOCKS.map((block) => (
              <div className="warranty-card" key={block.title}>
                <span className="warranty-card__icon">
                  <Icon name={block.icon} size={22} />
                </span>
                <h3>{block.title}</h3>
                {block.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
          <p className="support-cta">
            <Icon name="message" size={18} />
            Need more help?
            <Link {...sectionLink('/about', 'contact')} className="btn btn-outline btn-sm">
              Open the contact form
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
