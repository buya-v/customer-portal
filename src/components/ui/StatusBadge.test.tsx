import { render, screen } from '@testing-library/react';
import { StatusBadge } from './StatusBadge';

describe('StatusBadge', () => {
  it('renders correct text for status', () => {
    render(<StatusBadge status="in-transit" />);
    expect(screen.getByText('In Transit')).toBeInTheDocument();
  });

  it('applies success styles for delivered', () => {
    render(<StatusBadge status="delivered" />);
    const badge = screen.getByText('Delivered');
    expect(badge).toHaveClass('text-success');
    expect(badge).toHaveClass('bg-green-100');
  });

  it('applies warning styles for pending', () => {
    render(<StatusBadge status="pending" />);
    const badge = screen.getByText('Pending');
    expect(badge).toHaveClass('text-warning');
  });

  it('handles unknown status gracefully', () => {
    render(<StatusBadge status="unknown" />);
    const badge = screen.getByText('Unknown');
    expect(badge).toHaveClass('text-gray-600');
  });
});