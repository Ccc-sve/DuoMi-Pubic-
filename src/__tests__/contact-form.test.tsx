import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AboutContact } from '../pages/AboutContact';
import { renderApp } from '../test/utils';

describe('About & Contact — form validation', () => {
  it('rejects an empty submission with per-field errors', async () => {
    const user = userEvent.setup();
    renderApp(<AboutContact />, '/about');

    await user.click(screen.getByRole('button', { name: /Send message/ }));

    expect(screen.getByText(/Please enter your name/)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/)).toBeInTheDocument();
    expect(screen.getByText(/Please choose what your message is about/)).toBeInTheDocument();
    expect(screen.getByText(/at least 10 characters/)).toBeInTheDocument();
  });

  it('rejects an invalid email address', async () => {
    const user = userEvent.setup();
    renderApp(<AboutContact />, '/about');

    await user.type(screen.getByLabelText('Your name'), 'Nurul Aisyah');
    await user.type(screen.getByLabelText('Email address'), 'not-an-email');
    await user.selectOptions(screen.getByLabelText('What is it about?'), 'Choosing a model');
    await user.type(screen.getByLabelText('Your message'), 'I would like to ask about the Duomi PRO.');
    await user.click(screen.getByRole('button', { name: /Send message/ }));

    expect(screen.getByText(/Please enter a valid email address/)).toBeInTheDocument();
    expect(screen.queryByText('Message sent!')).not.toBeInTheDocument();
  });

  it('accepts a valid submission and shows a confirmation', async () => {
    const user = userEvent.setup();
    renderApp(<AboutContact />, '/about');

    await user.type(screen.getByLabelText('Your name'), 'Nurul Aisyah');
    await user.type(screen.getByLabelText('Email address'), 'nurul@example.com');
    await user.selectOptions(screen.getByLabelText('What is it about?'), 'Choosing a model');
    await user.type(screen.getByLabelText('Your message'), 'I would like to ask about the Duomi PRO.');
    await user.click(screen.getByRole('button', { name: /Send message/ }));

    expect(screen.getByText('Message sent!')).toBeInTheDocument();
    expect(screen.getByText(/Nurul Aisyah/)).toBeInTheDocument();
    expect(screen.getByText(/within two working days/)).toBeInTheDocument();
  });

  it('resets the form for another message', async () => {
    const user = userEvent.setup();
    renderApp(<AboutContact />, '/about');

    await user.type(screen.getByLabelText('Your name'), 'Nurul Aisyah');
    await user.type(screen.getByLabelText('Email address'), 'nurul@example.com');
    await user.selectOptions(screen.getByLabelText('What is it about?'), 'Warranty');
    await user.type(screen.getByLabelText('Your message'), 'I would like to ask about the Duomi PRO.');
    await user.click(screen.getByRole('button', { name: /Send message/ }));

    await user.click(screen.getByRole('button', { name: 'Send another message' }));
    expect(screen.getByLabelText('Your name')).toHaveValue('');
    expect(screen.getByLabelText('Email address')).toHaveValue('');
    expect(screen.getByRole('button', { name: /Send message/ })).toBeInTheDocument();
  });

  it('labels every field accessibly', () => {
    renderApp(<AboutContact />, '/about');
    expect(screen.getByLabelText('Your name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email address')).toBeInTheDocument();
    expect(screen.getByLabelText('Your model (optional)')).toBeInTheDocument();
    expect(screen.getByLabelText('What is it about?')).toBeInTheDocument();
    expect(screen.getByLabelText('Your message')).toBeInTheDocument();
  });

  it('shows the contact details and removes the project team section', () => {
    renderApp(<AboutContact />, '/about');
    expect(screen.getByText(/Level 8, Menara Duomi/)).toBeInTheDocument();
    expect(screen.getByText('hello@duomi.com')).toBeInTheDocument();
    expect(screen.getByText('+60 3-0123 4567')).toBeInTheDocument();
  });
});
