import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { HomePage } from './HomePage';
import { renderWithProviders } from '@/test/test-utils';

describe('HomePage', () => {
  it('renders core landing sections', () => {
    renderWithProviders(<HomePage />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Your Next/i);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Game Awaits/i);
    expect(
      screen.getByRole('heading', { name: /Games & Services/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Special Offers/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Pricing & Memberships/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^Booking$/i })).toBeInTheDocument();
  });
});
