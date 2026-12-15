export interface InstrumentPreview {
  id: string;
  name: string;
  price: number;
  image: string;
}

export type InstrumentCategory = 'contrabaixo' | 'guitarra' | 'violao';

export interface InstrumentImage {
  id: number;
  url: string;
  alt: string | null;
}

export interface Instrument {
  id: number;
  slug: string;
  name: string;
  brand: string;
  description: string | null;
  legend: string | null;
  specs: Record<string, string> | null;
  price: number;
  stringNum: number;
  stock: number;
  category: 'GUITARRA' | 'CONTRABAIXO' | 'VIOLAO';
  isFeatured: boolean;
  /** Cover image (first of the gallery). */
  image: string | null;
  images: InstrumentImage[];
}

export interface Page<Item> {
  items: Item[];
  page: number;
  limit: number;
  total: number;
  lastPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export type PaginatedInstruments = Page<Instrument>;

export interface BodyLogin {
  email: string;
  password: string;
}

enum Role {
  ADMIN = 'ADMIN_ROLE',
  USER = 'USER_ROLE',
}

export interface UserAuth {
  id: string;
  name: string;
  email: string;
  cpf: string;
  zipCode: string;
  address: string;
  role: Role;
  createdAt: Date | string;
  updatedAt: Date | string;
  phoneNumber?: string;
  profilePic?: string;
}

export type OrderStatus =
  'PENDING_PAYMENT' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELED' | 'REFUNDED';

export type PaymentMethod = 'PIX' | 'CARD';

export interface OrderItem {
  id: number;
  instrumentId: number;
  instrumentName: string;
  instrumentImage: string | null;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  orderedAt: string;
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  shipping: { recipientName: string; zipCode: string; address: string };
  payment: {
    method: PaymentMethod;
    status: 'PENDING' | 'APPROVED' | 'DECLINED' | 'REFUNDED' | 'CANCELED';
    amount: number;
    installments: number;
    pixCode: string | null;
    cardLast4: string | null;
    paidAt: string | null;
  } | null;
  items: OrderItem[];
}

export type OrdersResponse = Order[];

export interface SignalType {
  signal: AbortSignal;
}

export interface UserRegister {
  name: string;
  email: string;
  cpf: string;
  zipCode: string;
  address: string;
  role?: Role | 'USER_ROLE' | 'ADMIN_ROLE';
  phoneNumber?: string;
  profilePic?: string;
}

export interface CartItem {
  id: number;
  instrumentId: number;
  quantity: number;
  lineTotal: number;
  instrument: Instrument;
}

export interface ShoppingCart {
  id: number;
  items: CartItem[];
  totalItems: number;
  subtotal: number;
}

export type CartResponse = ShoppingCart;

export interface EnhancedShoppingCart extends Omit<ShoppingCart, 'items'> {
  items: (CartItem & {
    itemTotal: number;
  })[];
  totalItems: number;
  total: number;
}

export type CartItemProps = CartItem & { itemTotal: number };
