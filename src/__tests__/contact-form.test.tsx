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

    expect(screen.getByText(/Please enter your full name/)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/)).toBeInTheDocument();
    expect(screen.getByText(/Please choose an enquiry type/)).toBeInTheDocument();
    expect(screen.getByText(/at least 10 characters/)).toBeInTheDocument();
  });

  it('rejects an invalid email address', async () => {
    const user = userEvent.setup();
    renderApp(<AboutContact />, '/about');

    await user.type(screen.getByLabelText('Full name'), 'Nurul Aisyah');
    await user.type(screen.getByLabelText('Email address'), 'not-an-email');
    await user.selectOptions(screen.getByLabelText('Enquiry type'), 'Product question');
    await user.type(screen.getByLabelText('Message'), 'I would like to ask about the DUOMI PRO.');
    await user.click(screen.getByRole('button', { name: /Send message/ }));

    expect(screen.getByText(/Please enter a valid email address/)).toBeInTheDocument();
    expect(screen.queryByText('Message ready to go!')).not.toBeInTheDocument();
  });

  it('accepts a valid submission and shows a confirmation, not a fake email claim', async () => {
    const user = userEvent.setup();
    renderApp(<AboutContact />, '/about');

    await user.type(screen.getByLabelText('Full name'), 'Nurul Aisyah');
    await user.type(screen.getByLabelText('Email address'), 'nurul@example.com');
    await user.selectOptions(screen.getByLabelText('Enquiry type'), 'Product question');
    await user.type(screen.getByLabelText('Message'), 'I would like to ask about the DUOMI PRO.');
    await user.click(screen.getByRole('button', { name: /Send message/ }));

    expect(screen.getByText('Message ready to go!')).toBeInTheDocument();
    expect(screen.getByText(/Nurul Aisyah/)).toBeInTheDocument();
    // Honest demo language: nothing is actually sent.
    expect(screen.getByText(/no email is actually sent/i)).toBeInTheDocument();
  });

  it('resets the form for another message', async () => {
    const user = userEvent.setup();
    renderApp(<AboutContact />, '/about');

    await user.type(screen.getByLabelText('Full name'), 'Nurul Aisyah');
    await user.type(screen.getByLabelText('Email address'), 'nurul@example.com');
    await user.selectOptions(screen.getByLabelText('Enquiry type'), 'Feedback about the website');
    await user.type(screen.getByLabelText('Message'), 'I would like to ask about the DUOMI PRO.');
    await user.click(screen.getByRole('button', { name: /Send message/ }));

    await user.click(screen.getByRole('button', { name: 'Send another message' }));
    expect(screen.getByLabelText('Full name')).toHaveValue('');
    expect(screen.getByLabelText('Email address')).toHaveValue('');
    expect(screen.getByRole('button', { name: /Send message/ })).toBeInTheDocument();
  });

  it('labels every field accessibly', () => {
    renderApp(<AboutContact />, '/about');
    expect(screen.getByLabelText('Full name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email address')).toBeInTheDocument();
    expect(screen.getByLabelText('Enquiry type')).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toBeInTheDocument();
  });
});
