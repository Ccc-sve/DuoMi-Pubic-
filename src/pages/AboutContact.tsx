import { useState } from 'react';
import type { FormEvent } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { Icon } from '../components/Icons';
import type { IconName } from '../components/Icons';

/* ------------------------------------------------------------------ */
/* Team credits from the LEM313 proposal PDF (Group 16)                */
/* ------------------------------------------------------------------ */

const TEAM = [
  { name: 'ZHOU YAJING', id: '23101934', role: 'Project Coordinator & Website Structure' },
  { name: 'MENG YICEN', id: '23101769', role: 'UI/UX Designer' },
  { name: 'CAO JINZHAO', id: '23101635', role: 'Product Researcher & Content Writer' },
  { name: 'LIU RUOHAN', id: '23101740', role: 'Website Developer' },
  { name: 'WONG KIING SIE', id: '22303183', role: 'Testing & Quality Reviewer' },
];

const ENQUIRY_TYPES = [
  'General enquiry',
  'Product question',
  'Order & delivery question',
  'Warranty & support question',
  'Feedback about the website',
];

const VALUES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'home',
    title: 'Built for everyday Malaysian homes',
    text: 'Compact condos, landed houses, busy families and curious pets — our product writing and guides start from real, everyday homes, not showrooms.',
  },
  {
    icon: 'shield',
    title: 'Honesty over hype',
    text: 'No invented specifications, no fake testimonials presented as real, no hidden fees. If something is simulated — like our reviews and checkout — we say so, in plain sight.',
  },
  {
    icon: 'lightbulb',
    title: 'Learning, out loud',
    text: 'We created DUOMI as a coursework project, so every feature of this site doubles as a lesson: honest e-commerce design, accessible UX and transparent recommendation logic.',
  },
];

/* ------------------------------------------------------------------ */
/* Contact form                                                         */
/* ------------------------------------------------------------------ */

interface ContactState {
  fullName: string;
  email: string;
  enquiryType: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactState, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AboutContact() {
  const [form, setForm] = useState<ContactState>({
    fullName: '',
    email: '',
    enquiryType: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field: keyof ContactState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address, e.g. you@example.com.';
    }
    if (!form.enquiryType) {
      next.enquiryType = 'Please choose an enquiry type.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please tell us a little more (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    setSubmitted(Object.keys(next).length === 0);
  };

  const resetForm = () => {
    setForm({ fullName: '', email: '', enquiryType: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker kicker--light">About Us &amp; Contact</p>
          <h1>The story behind DUOMI</h1>
          <p className="page-head__lede">
            A fictional brand with a real mission: to show what honest, human e-commerce for smart
            home tech can look like.
          </p>
        </div>
      </header>

      {/* ------------------------------------------------ about */}
      <section className="section" aria-labelledby="about-title">
        <div className="container about__grid">
          <div>
            <SectionHeading
              id="about-title"
              kicker="About DUOMI"
              title="Smart cleaning, better living — and clearer choices"
              lede="DUOMI is an e-commerce website for robot vacuum cleaners: it introduces the products, compares them side by side and helps visitors pick the right model for their home. Shopping for smart home tech is confusing, so we built the store we wished existed — with plain language, transparent rules and no fake urgency."
            />
          </div>
          <div className="about__story card">
            <h3>Brand story</h3>
            <p>
              DUOMI began as an assignment: build a complete e-commerce experience for a product
              category full of jargon. Robot vacuums turned out to be the perfect subject — everyone
              wants one, few people can compare them confidently.
            </p>
            <p>
              The name plays on “home” (<em>duomi</em> is our made-up contraction of
              “do it for me”). The robot becomes a quiet member of the household — one that never
              complains about dust.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ vision & mission */}
      <section className="section section-alt" aria-labelledby="vm-title">
        <div className="container">
          <SectionHeading
            center
            id="vm-title"
            kicker="Vision & mission"
            title="What we are building towards"
            lede="Two sentences we keep coming back to while building this site."
          />
          <div className="grid-2">
            <div className="vm-card">
              <span className="vm-card__icon">
                <Icon name="target" size={26} />
              </span>
              <h3>Our vision</h3>
              <p>
                A future where choosing a smart home device takes minutes, not evenings — because
                the information is clear, honest and genuinely helpful.
              </p>
            </div>
            <div className="vm-card">
              <span className="vm-card__icon">
                <Icon name="zap" size={26} />
              </span>
              <h3>Our mission</h3>
              <p>
                To help working adults and smart-home enthusiasts choose confidently — through
                transparent comparisons, a rule-based matcher that explains itself, and guides
                written for real people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ why we created duomi */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <SectionHeading
            center
            id="why-title"
            kicker="Why we created DUOMI"
            title="Because choosing a vacuum should not need a manual"
            lede="We started with real shopper pain points and designed every page around them."
          />
          <div className="grid-3">
            {VALUES.map((value) => (
              <div className="why-card" key={value.title}>
                <span className="why-card__icon">
                  <Icon name={value.icon} size={24} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ team */}
      <section className="section section-alt" aria-labelledby="team-title">
        <div className="container">
          <SectionHeading
            center
            id="team-title"
            kicker="The team"
            title="LEM313 · Group 16"
            lede="Five students, one shared goal: a website that feels real, behaves honestly and passes the test."
          />
          <ul className="team-grid">
            {TEAM.map((member) => (
              <li className="member-card" key={member.id}>
                <span className="member-card__avatar" aria-hidden="true">
                  {member.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <h3>{member.name}</h3>
                <p className="member-card__id">{member.id}</p>
                <p className="member-card__role">{member.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ credits */}
      <section className="section" aria-labelledby="credits">
        <div className="container container--narrow">
          <SectionHeading
            center
            id="credits"
            kicker="Acknowledgements"
            title="Image & asset credits"
            lede="Everything visual on this site is either original artwork created for the project or freely licensed imagery, credited below."
          />
          <div className="credits card">
            <h3>Original artwork</h3>
            <p>
              The DUOMI logo, the three product illustrations, the homepage hero robot and all
              technology diagrams are original vector artwork drawn for this project — free to use
              without attribution.
            </p>
            <h3>Freely licensed photos</h3>
            <p>
              Two real-world photos on the Support page come from Wikimedia Commons under
              Creative Commons licences: “Robot vacuum in charge dock” by{' '}
              <a href="https://www.flickr.com/people/16105436@N00" target="_blank" rel="noreferrer">
                Kai Hendry
              </a>{' '}
              (<a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">
                CC BY 2.0
              </a>
              ), and “Roomba 805 underside” by{' '}
              <a href="https://commons.wikimedia.org/wiki/User:Piperpet" target="_blank" rel="noreferrer">
                Piperpet
              </a>{' '}
              (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">
                CC BY-SA 4.0
              </a>
              ). Full details are also in <code>PROJECT_NOTES.md</code>.
            </p>
            <h3>Fallbacks</h3>
            <p>
              Every image uses a branded fallback: if a file ever fails to load, a DUOMI-styled
              placeholder appears instead of a broken-image icon.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ contact form */}
      <section className="section section-alt" aria-labelledby="contact">
        <div className="container contact__grid">
          <div>
            <SectionHeading
              id="contact"
              kicker="Contact"
              title="Say hello"
              lede="Questions about a model, the comparison table, or the project itself? The form below is checked on the spot for mistakes — and it is a demonstration, so no email is actually sent."
            />
            <p className="contact__note">
              <Icon name="info" size={16} />
              This is a front-end demonstration for a coursework project. Submitting the form
              validates your input and shows a confirmation, but it does not send a message
              anywhere.
            </p>
          </div>

          {submitted ? (
            <div className="form-success" role="status" aria-live="polite">
              <span className="form-success__icon">
                <Icon name="checkCircle" size={40} />
              </span>
              <h3>Message ready to go!</h3>
              <p>
                Thanks, <strong>{form.fullName.trim()}</strong>. In a real website your{' '}
                <strong>{form.enquiryType.toLowerCase()}</strong> would now be on its way to the
                support team. For this project, this confirmation is the final step.
              </p>
              <button type="button" className="btn btn-primary" onClick={resetForm}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form card" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="ct-name">Full name</label>
                <input
                  id="ct-name"
                  className="input"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Nurul Aisyah"
                  value={form.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  aria-invalid={errors.fullName ? true : undefined}
                  aria-describedby={errors.fullName ? 'ct-name-error' : undefined}
                />
                {errors.fullName && (
                  <p id="ct-name-error" className="field-error">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="ct-email">Email address</label>
                <input
                  id="ct-email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'ct-email-error' : undefined}
                />
                {errors.email && (
                  <p id="ct-email-error" className="field-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="ct-type">Enquiry type</label>
                <select
                  id="ct-type"
                  className="input"
                  value={form.enquiryType}
                  onChange={(e) => update('enquiryType', e.target.value)}
                  aria-invalid={errors.enquiryType ? true : undefined}
                  aria-describedby={errors.enquiryType ? 'ct-type-error' : undefined}
                >
                  <option value="">Choose an enquiry type…</option>
                  {ENQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.enquiryType && (
                  <p id="ct-type-error" className="field-error">
                    {errors.enquiryType}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="ct-message">Message</label>
                <textarea
                  id="ct-message"
                  className="input"
                  rows={5}
                  placeholder="Tell us what you would like to know…"
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'ct-message-error' : undefined}
                />
                {errors.message && (
                  <p id="ct-message-error" className="field-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn-accent btn-lg">
                <Icon name="send" size={18} /> Send message (demo)
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
