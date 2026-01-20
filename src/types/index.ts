export type OrderStatus = 'pending' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Milestone {
  status: string;
  timestamp: string;
  location: string;
}

export interface Shipment {
  id: string;
  order_id: string;
  tracking_number: string;
  carrier: string;
  current_location: { lat: number; lng: number };
  estimated_delivery: string;
  milestones: Milestone[];
}

export interface Order {
  id: string;
  customer_id: string;
  items: OrderItem[];
  total_amount: number;
  status: OrderStatus;
  created_at: string;
  shipment?: Shipment;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
}