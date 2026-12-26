import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Support } from '../pages/Support';
import { FAQ_IDS } from '../data/faqs';
import { en } from '../i18n/en';
import { renderApp } from '../test/utils';

describe('Support page — FAQ accordion', () => {
  it('renders at least eight FAQ questions', () => {
    renderApp(<Support />, '/support');
    const buttons = screen.getAllByRole('button', { name: /./ });
    const faqButtons = buttons.filter((button) =>
      FAQ_IDS.some((faq) => button.textContent?.includes(en[`faq.${faq.id}.q`] as string))
    );
    expect(FAQ_IDS.length).toBeGreaterThanOrEqual(8);
    expect(faqButtons.length).toBe(FAQ_IDS.length);
  });

  it('opens one answer at a time with proper ARIA state', async () => {
    const user = userEvent.setup();
    renderApp(<Support />, '/support');

    const firstQuestion = screen.getByRole('button', { name: /What is Duomi?/ });
    const secondQuestion = screen.getByRole('button', { name: /How do I set up my Duomi for the first time/ });

    // First item is open by default.
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'false');

    await user.click(secondQuestion);
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'true');
    expect(firstQuestion).toHaveAttribute('aria-expanded', 'false');

    // Clicking the open item closes it again.
    await user.click(secondQuestion);
    expect(secondQuestion).toHaveAttribute('aria-expanded', 'false');
  });

  it('answers are labelled and linked for screen readers', () => {
    renderApp(<Support />, '/support');
    const firstQuestion = screen.getByRole('button', { name: /What is Duomi?/ });
    const answerId = firstQuestion.getAttribute('aria-controls');
    expect(answerId).toBeTruthy();
    const answer = document.getElementById(answerId as string);
    expect(answer).not.toBeNull();
    expect(answer?.getAttribute('role')).toBe('region');
    expect(answer?.getAttribute('aria-labelledby')).toBe(firstQuestion.id);
  });

  it('shows the warranty terms from the design (24 / 12 / 30)', () => {
    renderApp(<Support />, '/support');
    expect(screen.getByText('24 months — robot')).toBeInTheDocument();
    expect(screen.getByText('12 months — battery')).toBeInTheDocument();
    expect(screen.getByText('30 days — wear parts')).toBeInTheDocument();
    expect(screen.getAllByText(/starts on the day of delivery/i).length).toBeGreaterThan(0);
  });

  it('shows the six setup steps', () => {
    renderApp(<Support />, '/support');
    expect(screen.getByText('Place the dock.')).toBeInTheDocument();
    expect(screen.getByText('Charge the robot.')).toBeInTheDocument();
    expect(screen.getByText('Clear the floor.')).toBeInTheDocument();
    expect(screen.getByText('Connect the app.')).toBeInTheDocument();
    expect(screen.getByText('Run the first clean.')).toBeInTheDocument();
    expect(screen.getByText('Set a schedule.')).toBeInTheDocument();
  });
});
