/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Pizza {
  id: string;
  name: string;
  description: string;
  category: 'classica' | 'outras';
  price: number;
  ingredients: string;
  image: string;
  popular?: boolean;
}

export type PizzaSize = 'broto' | 'media' | 'grande';
export type PizzaCrust = 'tradicional' | 'recheada_catupiry' | 'recheada_cheddar';

export interface CartItem {
  id: string;
  pizza: Pizza;
  size: PizzaSize;
  crust: PizzaCrust;
  quantity: number;
  notes: string;
  extraToppings: string[];
}

export interface UserProfile {
  name: string;
  phone: string;
  street: string;
  number: string;
  neighborhood: string;
  reference: string;
}

export type OrderStatus = 'recebido' | 'preparo' | 'forno' | 'entrega' | 'entregue';
export type PaymentMethod = 'pix' | 'credit' | 'money';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  deliveryFee: number;
  status: OrderStatus;
  timestamp: string;
  paymentMethod: PaymentMethod;
  address: UserProfile;
  changeFor?: string;
  whatsappSent?: boolean;
}
