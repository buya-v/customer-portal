import { create } from 'zustand';
import { Order, User } from '../types';

interface StoreState {
  user: User | null;
  orders: Order[];
  isLoading: boolean;
  error: string | null;
  login: (email: string) => Promise<void>;
  logout: () => void;
  fetchOrders: () => Promise<void>;
  downloadInvoice: (orderId: string) => Promise<void>;
}

// Mock Data Generator
const generateMockOrders = (): Order[] => [
  {
    id: 'ORD-2023-001',
    customer_id: 'CUST-001',
    total_amount: 1250.00,
    status: 'delivered',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    items: [{ id: 'ITM-1', name: 'Industrial Drill', quantity: 1, price: 1250.00 }],
    shipment: {
      id: 'SHP-001',
      order_id: 'ORD-2023-001',
      tracking_number: '1Z999AA10123456784',
      carrier: 'UPS',
      current_location: { lat: 40.7128, lng: -74.0060 },
      estimated_delivery: new Date(Date.now() - 86400000).toISOString(),
      milestones: [
        { status: 'Delivered', timestamp: new Date(Date.now() - 86400000).toISOString(), location: 'New York, NY' },
        { status: 'Out for Delivery', timestamp: new Date(Date.now() - 90000000).toISOString(), location: 'New York, NY' }
      ]
    }
  },
  {
    id: 'ORD-2023-002',
    customer_id: 'CUST-001',
    total_amount: 450.50,
    status: 'shipped',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    items: [{ id: 'ITM-2', name: 'Safety Helmets', quantity: 5, price: 90.10 }],
    shipment: {
      id: 'SHP-002',
      order_id: 'ORD-2023-002',
      tracking_number: '987654321000',
      carrier: 'FedEx',
      current_location: { lat: 34.0522, lng: -118.2437 },
      estimated_delivery: new Date(Date.now() + 86400000).toISOString(),
      milestones: [
        { status: 'In Transit', timestamp: new Date().toISOString(), location: 'Los Angeles, CA' }
      ]
    }
  },
  {
    id: 'ORD-2023-003',
    customer_id: 'CUST-001',
    total_amount: 2200.00,
    status: 'pending',
    created_at: new Date().toISOString(),
    items: [{ id: 'ITM-3', name: 'Concrete Mixer', quantity: 1, price: 2200.00 }]
  }
];

export const useStore = create<StoreState>((set) => ({
  user: null,
  orders: [],
  isLoading: false,
  error: null,

  login: async (email: string) => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      if (!email.includes('@')) throw new Error('Invalid email format');
      
      set({
        user: {
          id: 'CUST-001',
          name: 'David Thompson',
          email,
          role: 'customer'
        },
        isLoading: false
      });
    } catch (err) {
      set({ error: (err as Error).message, isLoading: false });
    }
  },

  logout: () => set({ user: null, orders: [] }),

  fetchOrders: async () => {
    set({ isLoading: true });
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 600));
      set({ orders: generateMockOrders(), isLoading: false });
    } catch (err) {
      set({ error: 'Failed to fetch orders', isLoading: false });
    }
  },

  downloadInvoice: async (orderId: string) => {
    console.log(`Downloading invoice for ${orderId}...`);
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In real app, this would handle Blob/PDF stream
  }
}));