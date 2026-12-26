import { describe, expect, it } from 'vitest';
import { fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CompareModels } from '../pages/CompareModels';
import { renderApp } from '../test/utils';

function answer(question: string, option: string) {
  const fieldset = screen
    .getByText(question)
    .closest('fieldset');
  expect(fieldset).not.toBeNull();
  const radio = within(fieldset as HTMLElement).getByRole('radio', { name: option });
  fireEvent.click(radio);
}

describe('Compare models page', () => {
  it('starts with an idle state and a disabled button', () => {
    renderApp(<CompareModels />, '/compare');
    expect(screen.getByText('Your recommendation will appear here')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Get my recommendation' })).toBeDisabled();
    expect(screen.getByText('0 of 5 questions answered')).toBeInTheDocument();
  });

  it('enables the button only after all five questions are answered', () => {
    renderApp(<CompareModels />, '/compare');
    const button = screen.getByRole('button', { name: 'Get my recommendation' });
    answer('What is your budget?', 'Below RM500');
    expect(button).toBeDisabled();
    answer('How often will you use it?', 'Every day');
    answer('How large is your cleaning area?', 'Small');
    answer('What is your main need?', 'Basic cleaning');
    answer('Do you want self-cleaning features?', 'Yes');
    expect(button).toBeEnabled();
    expect(screen.getByText('5 of 5 questions answered')).toBeInTheDocument();
  });

  it('never recommends above the selected budget: below RM500 + self-cleaning → LITE', async () => {
    const user = userEvent.setup();
    renderApp(<CompareModels />, '/compare');

    answer('What is your budget?', 'Below RM500');
    answer('How often will you use it?', 'Every day');
    answer('How large is your cleaning area?', 'Small');
    answer('What is your main need?', 'Basic cleaning');
    answer('Do you want self-cleaning features?', 'Yes');

    await user.click(screen.getByRole('button', { name: 'Get my recommendation' }));

    expect(screen.getByText('Your recommendation')).toBeInTheDocument();
    const top = document.querySelector('.rec__top') as HTMLElement;
    expect(within(top).getByRole('heading', { name: 'Duomi LITE' })).toBeInTheDocument();
    expect(within(top).queryByText('Duomi ULTRA')).not.toBeInTheDocument();
    expect(screen.queryByText('Above your budget — see the note below.')).not.toBeInTheDocument();
    // Under RM500 only the LITE fits, so there is no alternative block.
    expect(document.querySelector('.rec__alt')).toBeNull();
    expect(screen.getAllByText(/the only Duomi that fits this budget/).length).toBeGreaterThan(0);
    // The comparison table highlights the LITE column.
    expect(screen.getAllByText('Best Match for You').length).toBeGreaterThanOrEqual(2);
  });

  it('recommends the LITE for basic low-budget needs without a warning', async () => {
    const user = userEvent.setup();
    renderApp(<CompareModels />, '/compare');

    answer('What is your budget?', 'Below RM500');
    answer('How often will you use it?', 'Occasionally');
    answer('How large is your cleaning area?', 'Small');
    answer('What is your main need?', 'Basic cleaning');
    answer('Do you want self-cleaning features?', 'No');

    await user.click(screen.getByRole('button', { name: 'Get my recommendation' }));

    expect(screen.getByText('Your recommendation')).toBeInTheDocument();
    expect(screen.getAllByText('Duomi LITE').length).toBeGreaterThan(0);
    expect(screen.queryByText('Above your budget — see the note below.')).not.toBeInTheDocument();
  });

  it('lets the user start over and resets the questionnaire and result', async () => {
    const user = userEvent.setup();
    renderApp(<CompareModels />, '/compare');

    answer('What is your budget?', 'RM500 – RM1,000');
    answer('How often will you use it?', 'Several times a week');
    answer('How large is your cleaning area?', 'Medium');
    answer('What is your main need?', 'Smarter navigation');
    answer('Do you want self-cleaning features?', 'No');
    await user.click(screen.getByRole('button', { name: 'Get my recommendation' }));
    expect(screen.getByText('Your recommendation')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Start over/ }));
    expect(screen.getByText('Your recommendation will appear here')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Get my recommendation' })).toBeDisabled();
    expect(screen.getByText('0 of 5 questions answered')).toBeInTheDocument();
  });

  it('shows the how-it-matched table with the user\u2019s answers', async () => {
    const user = userEvent.setup();
    renderApp(<CompareModels />, '/compare');

    answer('What is your budget?', 'Above RM1,000');
    answer('How often will you use it?', 'Every day');
    answer('How large is your cleaning area?', 'Large');
    answer('What is your main need?', 'Full automatic cleaning');
    answer('Do you want self-cleaning features?', 'Yes');
    await user.click(screen.getByRole('button', { name: 'Get my recommendation' }));

    const summary = screen.getByText('How your answers matched');
    expect(summary).toBeInTheDocument();
    // The matched table lists each question with the chosen answer.
    expect(screen.getByRole('cell', { name: 'Above RM1,000' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Every day' })).toBeInTheDocument();
  });
});
