import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach } from 'vitest';
import { OrderList } from '../OrderList';
import { useOrderStore } from '../../store/useOrderStore';

describe('OrderList', () => {
  beforeEach(() => {
    // Reset store state before each test
    useOrderStore.setState({
      searchQuery: '',
      statusFilter: 'all',
      orders: [
        {
          id: 'ORD-1',
          customerId: 'C-1',
          items: [{ id: 'i1', name: 'Drill', quantity: 1, price: 100 }],
          totalAmount: 100,
          status: 'delivered',
          createdAt: new Date().toISOString()
        },
        {
          id: 'ORD-2',
          customerId: 'C-1',
          items: [{ id: 'i2', name: 'Hammer', quantity: 1, price: 20 }],
          totalAmount: 20,
          status: 'pending',
          createdAt: new Date().toISOString()
        }
      ]
    });
  });

  it('renders list of orders', () => {
    render(<OrderList />);
    expect(screen.getByText('ORD-1')).toBeInTheDocument();
    expect(screen.getByText('ORD-2')).toBeInTheDocument();
  });

  it('filters by status', async () => {
    const user = userEvent.setup();
    render(<OrderList />);
    
    const select = screen.getByLabelText('Filter by status');
    await user.selectOptions(select, 'pending');
    
    expect(screen.queryByText('ORD-1')).not.toBeInTheDocument();
    expect(screen.getByText('ORD-2')).toBeInTheDocument();
  });

  it('filters by search query', async () => {
    const user = userEvent.setup();
    render(<OrderList />);
    
    const searchInput = screen.getByLabelText('Search orders');
    await user.type(searchInput, 'Hammer');
    
    expect(screen.queryByText('ORD-1')).not.toBeInTheDocument();
    expect(screen.getByText('ORD-2')).toBeInTheDocument();
  });

  it('shows empty state when no results found', async () => {
    const user = userEvent.setup();
    render(<OrderList />);
    
    const searchInput = screen.getByLabelText('Search orders');
    await user.type(searchInput, 'NON_EXISTENT_ITEM');
    
    expect(screen.getByText('No orders found matching your criteria.')).toBeInTheDocument();
  });
});