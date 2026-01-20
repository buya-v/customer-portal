import { create } from 'zustand';
import { Order, OrderStatus } from '../types';

// Mock Data
const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    customerId: 'CUST-001',
    items: [{ id: 'ITM-1', name: 'Industrial Drill Bit Set', quantity: 1, price: 125.00 }],
    totalAmount: 125.00,
    status: 'delivered',
    createdAt: '2023-10-15T10:00:00Z',
    shipment: {
      id: 'SHP-001',
      trackingNumber: '1Z999AA10123456784',
      carrier: 'UPS',
      status: 'Delivered',
      estimatedDelivery: '2023-10-18T14:30:00Z',
      currentLocation: 'San Francisco, CA'
    }
  },
  {
    id: 'ORD-1002',
    customerId: 'CUST-001',
    items: [{ id: 'ITM-2', name: 'Safety Helmets (Yellow)', quantity: 5, price: 45.00 }],
    totalAmount: 225.00,
    status: 'shipped',
    createdAt: '2023-10-20T09:15:00Z',
    shipment: {
      id: 'SHP-002',
      trackingNumber: '1Z999AA10123456799',
      carrier: 'FedEx',
      status: 'In Transit',
      estimatedDelivery: '2023-10-24T18:00:00Z',
      currentLocation: 'Denver, CO'
    }
  },
  {
    id: 'ORD-1003',
    customerId: 'CUST-001',
    items: [{ id: 'ITM-3', name: 'Concrete Mixer', quantity: 1, price: 1200.00 }],
    totalAmount: 1200.00,
    status: 'pending',
    createdAt: '2023-10-22T16:45:00Z'
  }
];

interface OrderState {
  orders: Order[];
  searchQuery: string;
  statusFilter: OrderStatus | 'all';
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: OrderStatus | 'all') => void;
  filteredOrders: () => Order[];
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: MOCK_ORDERS,
  searchQuery: '',
  statusFilter: 'all',
  setSearchQuery: (query) => set({ searchQuery: query }),
  setStatusFilter: (status) => set({ statusFilter: status }),
  filteredOrders: () => {
    const { orders, searchQuery, statusFilter } = get();
    return orders.filter(order => {
      const matchesSearch = 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }
}));