import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Support } from '../pages/Support';
import { FAQS } from '../data/faqs';
import { renderApp } from '../test/utils';

describe('Support page — FAQ accordion', () => {
  it('renders at least eight FAQ questions', () => {
    renderApp(<Support />, '/support');
    const buttons = screen.getAllByRole('button', { name: /./ });
    const faqButtons = buttons.filter((button) =>
      FAQS.some((faq) => button.textContent?.includes(faq.question))
    );
    expect(FAQS.length).toBeGreaterThanOrEqual(8);
    expect(faqButtons.length).toBe(FAQS.length);
  });

  it('opens one answer at a time with proper ARIA state', async () => {
    const user = userEvent.setup();
    renderApp(<Support />, '/support');

    const firstQuestion = screen.getByRole('button', { name: /Is DUOMI a real brand/ });
    const secondQuestion = screen.getByRole('button', { name: /How do I set up my DUOMI for the first time/ });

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
    const firstQuestion = screen.getByRole('button', { name: /Is DUOMI a real brand/ });
    const answerId = firstQuestion.getAttribute('aria-controls');
    expect(answerId).toBeTruthy();
    const answer = document.getElementById(answerId as string);
    expect(answer).not.toBeNull();
    expect(answer?.getAttribute('role')).toBe('region');
    expect(answer?.getAttribute('aria-labelledby')).toBe(firstQuestion.id);
  });

  it('warranty section stays honest about the fictional brand', () => {
    renderApp(<Support />, '/support');
    expect(screen.getByText(/no official warranty exists/i)).toBeInTheDocument();
  });
});
