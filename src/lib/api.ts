import { Order } from '../types';

// Simulated Database
const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2024-001',
    customerId: 'CUST-001',
    items: [{ id: 'ITM-1', name: 'Industrial Pump X200', quantity: 1, price: 1250.00 }],
    totalAmount: 1250.00,
    status: 'delivered',
    createdAt: '2023-12-15T10:00:00Z',
    trackingNumber: '1Z999AA10123456784'
  },
  {
    id: 'ORD-2024-002',
    customerId: 'CUST-001',
    items: [
      { id: 'ITM-2', name: 'Safety Gloves (Pack)', quantity: 5, price: 25.00 },
      { id: 'ITM-3', name: 'Helmet Type-B', quantity: 2, price: 45.00 }
    ],
    totalAmount: 215.00,
    status: 'shipped',
    createdAt: '2024-02-10T14:30:00Z',
    trackingNumber: '1Z999AA10123456785'
  },
  {
    id: 'ORD-2024-003',
    customerId: 'CUST-001',
    items: [{ id: 'ITM-4', name: 'Hydraulic Seal Kit', quantity: 1, price: 85.00 }],
    totalAmount: 85.00,
    status: 'pending',
    createdAt: '2024-02-20T09:15:00Z'
  }
];

export const api = {
  getOrders: async (): Promise<Order[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return MOCK_ORDERS;
  },

  downloadInvoice: async (orderId: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(`Downloading invoice for ${orderId}`);
    return true;
  }
};