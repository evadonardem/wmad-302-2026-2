import { CartItem } from '@/types/product';

export interface DeliveryAddress {
  id: string;
  name: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  brand: string;
  last4: string;
}

export interface OrderRecord {
  id: string | number;
  createdAt: string;
  total: number;
  items: CartItem[];
}
