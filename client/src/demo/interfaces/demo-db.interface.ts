import type { InstrumentCategoryCode } from '@/shared/interfaces/instrument.interface';
import type { OrderStatus } from '@/shared/interfaces/order-status.interface';
import type { Role } from '@/shared/interfaces/user.interface';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  password: string;
  cpf: string;
  phoneNumber: string | null;
  zipCode: string;
  address: string;
  profilePic: string | null;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

export interface DemoImage {
  id: number;
  url: string;
  alt: string | null;
}

export interface DemoInstrument {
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
  category: InstrumentCategoryCode;
  isFeatured: boolean;
  images: DemoImage[];
  /** Average and count of the reviews, kept in step with them (as the API stores them). */
  rating: DemoRating;
  createdAt: string;
  archivedAt: string | null;
}

export interface DemoRating {
  average: number;
  count: number;
}

export interface DemoReview {
  id: number;
  instrumentId: number;
  userId: string;
  rating: number;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DemoCartItem {
  id: number;
  instrumentId: number;
  quantity: number;
}

export interface DemoCart {
  id: number;
  userId: string;
  items: DemoCartItem[];
}

export type DemoPaymentMethod = 'PIX' | 'CARD';

export type DemoPaymentStatus = 'PENDING' | 'APPROVED' | 'DECLINED' | 'REFUNDED' | 'CANCELED';

export interface DemoPayment {
  method: DemoPaymentMethod;
  status: DemoPaymentStatus;
  amount: number;
  installments: number;
  pixCode: string | null;
  cardLast4: string | null;
  paidAt: string | null;
}

export interface DemoOrderItem {
  id: number;
  instrumentId: number;
  instrumentName: string;
  instrumentImage: string | null;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface DemoShipping {
  recipientName: string;
  zipCode: string;
  address: string;
}

export interface DemoOrder {
  id: string;
  userId: string;
  status: OrderStatus;
  orderedAt: string;
  updatedAt: string;
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  shipping: DemoShipping;
  payment: DemoPayment;
  items: DemoOrderItem[];
}

/**
 * The demo's "database": the same records the API keeps, in plain JSON for localStorage.
 * Money is stored in reais, as the API sends it; calculations go through cents (see rules/).
 */
export interface DemoDb {
  /** Schema version; stored data of another version is replaced by a fresh demo. */
  version: number;
  /** Who is signed in (the demo has no cookies). */
  sessionUserId: string | null;
  users: DemoUser[];
  instruments: DemoInstrument[];
  carts: DemoCart[];
  orders: DemoOrder[];
  reviews: DemoReview[];
  /** Last numeric id handed out (instruments, images, carts and their items, reviews). */
  lastId: number;
}
