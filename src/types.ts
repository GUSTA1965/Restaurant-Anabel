export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: CategoryID;
}

export type CategoryID = 'entradas' | 'fondos' | 'bebidas' | 'postres';

export interface Category {
  id: CategoryID;
  label: string;
  icon: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type PaymentMethod = 'yape' | 'tarjeta' | 'interbank';

export interface OrderDetails {
  items: CartItem[];
  total: number;
  deliveryType: 'delivery' | 'takeaway';
  paymentMethod: PaymentMethod;
  name: string;
  address?: string;
  phone: string;
}
