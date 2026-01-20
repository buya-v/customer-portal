import { render, screen } from '@testing-library/react';
import { StatusBadge } from '../StatusBadge';

describe('StatusBadge', () => {
  it('renders correct label text', () => {
    render(<StatusBadge status="shipped" />);
    expect(screen.getByText('shipped')).toBeInTheDocument();
  });

  it('applies green styles for delivered status', () => {
    render(<StatusBadge status="delivered" />);
    const badge = screen.getByText('delivered');
    expect(badge).toHaveClass('bg-green-100');
  });

  it('applies amber styles for pending status', () => {
    render(<StatusBadge status="pending" />);
    const badge = screen.getByText('pending');
    expect(badge).toHaveClass('bg-amber-100');
  });

  it('applies blue styles for shipped status', () => {
    render(<StatusBadge status="shipped" />);
    const badge = screen.getByText('shipped');
    expect(badge).toHaveClass('bg-blue-100');
  });
});