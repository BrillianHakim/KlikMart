export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  createdAt: string;
}

export type CartItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export type User = {
  id: string;
  name: string;
  email: string;
  address?: string;
}

export type Order = {
  id: string;
  userId: string;
  items: CartItem[];
  shippingAddress: string;
  paymentMethod: string;
  total: number;
  status: 'pending' | 'shipped' | 'completed';
  createdAt: string;
}
