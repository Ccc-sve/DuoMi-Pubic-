import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Products } from '../pages/Products';
import { renderApp } from '../test/utils';

describe('Our Products page', () => {
  it('lists all three models by default', () => {
    renderApp(<Products />, '/products');
    expect(screen.getByText('DUOMI LITE')).toBeInTheDocument();
    expect(screen.getByText('DUOMI PRO')).toBeInTheDocument();
    expect(screen.getByText('DUOMI ULTRA')).toBeInTheDocument();
    expect(screen.getByText(/Showing/)).toHaveTextContent('3');
  });

  it('searches by keyword and narrows the results live', async () => {
    const user = userEvent.setup();
    renderApp(<Products />, '/products');

    await user.type(screen.getByRole('searchbox'), 'lidar');
    expect(screen.getByText('DUOMI PRO')).toBeInTheDocument();
    expect(screen.getByText('DUOMI ULTRA')).toBeInTheDocument();
    expect(screen.queryByText('DUOMI LITE')).not.toBeInTheDocument();
    expect(screen.getByText(/Showing/)).toHaveTextContent('2');
  });

  it('filters by price band', async () => {
    const user = userEvent.setup();
    renderApp(<Products />, '/products');

    await user.click(screen.getByRole('radio', { name: 'Below RM600' }));
    expect(screen.getByText('DUOMI LITE')).toBeInTheDocument();
    expect(screen.queryByText('DUOMI PRO')).not.toBeInTheDocument();
    expect(screen.queryByText('DUOMI ULTRA')).not.toBeInTheDocument();
  });

  it('filters by features', async () => {
    const user = userEvent.setup();
    renderApp(<Products />, '/products');

    await user.click(screen.getByRole('checkbox', { name: 'Automatic mop cleaning' }));
    expect(screen.getByText('DUOMI ULTRA')).toBeInTheDocument();
    expect(screen.queryByText('DUOMI PRO')).not.toBeInTheDocument();
    expect(screen.queryByText('DUOMI LITE')).not.toBeInTheDocument();
  });

  it('shows an empty state with a working reset button', async () => {
    const user = userEvent.setup();
    renderApp(<Products />, '/products');

    await user.type(screen.getByRole('searchbox'), 'lawnmower');
    expect(screen.getByText('No models match those filters')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reset all filters/ }));
    expect(screen.getByText('DUOMI LITE')).toBeInTheDocument();
    expect(screen.getByText('DUOMI PRO')).toBeInTheDocument();
    expect(screen.getByText('DUOMI ULTRA')).toBeInTheDocument();
  });
});
