import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { OrderCard } from '../OrderCard';
import { Order } from '../../../types';
import { describe, it, expect, vi } from 'vitest';

const mockOrder: Order = {
  id: 'ORD-001',
  customerId: 'u_1',
  items: [{ id: '1', name: 'Item', quantity: 1, price: 100 }],
  totalAmount: 100,
  status: 'shipped',
  createdAt: '2023-01-01T12:00:00Z'
};

describe('OrderCard', () => {
  it('renders order details correctly', () => {
    render(<OrderCard order={mockOrder} onTrackClick={() => {}} />);
    expect(screen.getByText('Order #ORD-001')).toBeInTheDocument();
    expect(screen.getByText('$100.00')).toBeInTheDocument();
    expect(screen.getByText('shipped')).toBeInTheDocument();
  });

  it('calls onTrackClick when Track button is clicked', () => {
    const handleTrack = vi.fn();
    render(<OrderCard order={mockOrder} onTrackClick={handleTrack} />);
    
    const trackBtn = screen.getByText(/track shipment/i);
    fireEvent.click(trackBtn);
    
    expect(handleTrack).toHaveBeenCalledWith('ORD-001');
  });

  it('simulates invoice download', async () => {
    render(<OrderCard order={mockOrder} onTrackClick={() => {}} />);
    const downloadBtn = screen.getByText(/invoice/i);
    
    fireEvent.click(downloadBtn);
    // Check for loading state (button becomes disabled)
    expect(downloadBtn.closest('button')).toBeDisabled();
    
    // Wait for mock async to finish
    await waitFor(() => {
      expect(downloadBtn.closest('button')).not.toBeDisabled();
    }, { timeout: 2000 });
  });
});