import { Order, User } from '../types';

export const MOCK_USER: User = {
  id: 'u_123',
  name: 'David Thompson',
  email: 'david@example.com',
  role: 'customer'
};

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-7782-X',
    customer_id: 'u_123',
    status: 'in-transit' as any, // Mapped to shipped usually, but strictly using types below
    created_at: '2023-10-25T10:00:00Z',
    total_amount: 1250.50,
    items: [
      { id: 'p1', name: 'Industrial Drill Bit Set', quantity: 2, price: 400.00 },
      { id: 'p2', name: 'Safety Gloves (L)', quantity: 10, price: 45.05 }
    ],
    shipment: {
      id: 'shp_001',
      order_id: 'ORD-7782-X',
      tracking_number: '1Z999AA10123456784',
      carrier: 'UPS',
      current_location: { lat: 40.7128, lng: -74.0060 },
      estimated_delivery: '2023-10-28T14:00:00Z',
      milestones: [
        { status: 'Order Processed', timestamp: '2023-10-25T10:30:00Z', location: 'Warehouse A', completed: true },
        { status: 'In Transit', timestamp: '2023-10-26T08:15:00Z', location: 'Distribution Center', completed: true },
        { status: 'Out for Delivery', timestamp: '2023-10-28T07:00:00Z', location: 'Local Facility', completed: false }
      ]
    }
  },
  {
    id: 'ORD-9921-A',
    customer_id: 'u_123',
    status: 'delivered',
    created_at: '2023-10-20T09:00:00Z',
    total_amount: 450.00,
    items: [
      { id: 'p3', name: 'Hydraulic Fluid 5gal', quantity: 1, price: 450.00 }
    ],
    shipment: {
      id: 'shp_002',
      order_id: 'ORD-9921-A',
      tracking_number: '9988776655',
      carrier: 'FedEx',
      current_location: { lat: 34.0522, lng: -118.2437 },
      estimated_delivery: '2023-10-23T11:00:00Z',
      milestones: [
        { status: 'Delivered', timestamp: '2023-10-23T11:30:00Z', location: 'Front Desk', completed: true }
      ]
    }
  },
  {
    id: 'ORD-3321-B',
    customer_id: 'u_123',
    status: 'pending',
    created_at: '2023-10-27T16:45:00Z',
    total_amount: 2200.00,
    items: [
      { id: 'p4', name: 'Steel Beams (Custom)', quantity: 5, price: 440.00 }
    ]
  }
];