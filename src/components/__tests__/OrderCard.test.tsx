import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { OrderCard } from '../OrderCard';
import { Order } from '../../types';
import { vi } from 'vitest';

// Mock the store
const mockDownloadInvoice = vi.fn();
vi.mock('../../store/store', () => ({
  useStore: () => ({
    downloadInvoice: mockDownloadInvoice
  })
}));

const mockOrder: Order = {
  id: 'ORD-123',
  customer_id: 'CUST-1',
  items: [{ id: '1', name: 'Test Item', quantity: 1, price: 100 }],
  total_amount: 100,
  status: 'shipped',
  created_at: new Date().toISOString(),
  shipment: {
    id: 'SHP-1',
    order_id: 'ORD-123',
    tracking_number: 'TRACK123',
    carrier: 'UPS',
    current_location: { lat: 0, lng: 0 },
    estimated_delivery: new Date().toISOString(),
    milestones: []
  }
};

describe('OrderCard', () => {
  it('renders order summary details', () => {
    render(<OrderCard order={mockOrder} />);
    expect(screen.getByText('ORD-123')).toBeInTheDocument();
    expect(screen.getByText('$100.00')).toBeInTheDocument();
    expect(screen.getByText('shipped')).toBeInTheDocument();
  });

  it('expands to show details when clicked', () => {
    render(<OrderCard order={mockOrder} />);
    
    // Details should be hidden initially
    expect(screen.queryByText('Test Item')).not.toBeInTheDocument();
    
    // Click main card area
    fireEvent.click(screen.getByRole('button'));
    
    // Details should appear
    expect(screen.getByText('1x Test Item')).toBeInTheDocument();
    expect(screen.getByText('Carrier: UPS')).toBeInTheDocument();
  });

  it('handles invoice download click', async () => {
    render(<OrderCard order={mockOrder} />);
    
    // Expand first
    fireEvent.click(screen.getByRole('button'));
    
    const downloadBtn = screen.getByText('Download Invoice');
    fireEvent.click(downloadBtn);

    expect(mockDownloadInvoice).toHaveBeenCalledWith('ORD-123');
    
    // Check loading state (optimistic update)
    await waitFor(() => {
      expect(screen.getByText('Generating...')).toBeInTheDocument();
    });
  });
});