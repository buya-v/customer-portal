import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusBadge } from '../StatusBadge';

describe('StatusBadge Component', () => {
  it('renders the correct label for pending status', () => {
    render(<StatusBadge status="pending" />);
    const badge = screen.getByRole('status');
    expect(badge).toHaveTextContent('Pending');
    expect(badge).toHaveClass('text-warning');
  });

  it('renders the correct label for delivered status', () => {
    render(<StatusBadge status="delivered" />);
    const badge = screen.getByRole('status');
    expect(badge).toHaveTextContent('Delivered');
    expect(badge).toHaveClass('text-success');
  });

  it('applies custom class names', () => {
    render(<StatusBadge status="shipped" className="custom-class" />);
    const badge = screen.getByRole('status');
    expect(badge).toHaveClass('custom-class');
  });
});