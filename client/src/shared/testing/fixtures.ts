import type { Instrument } from '../interfaces/instrument.interface';
import type { User } from '../interfaces/user.interface';

export const buildUser = (overrides: Partial<User> = {}): User => ({
  id: '0e7dc832-b949-49ed-9882-e496cfac5b3e',
  name: 'cristian daniel',
  email: 'cris@silverhand.com',
  cpf: '12345678942',
  phoneNumber: null,
  zipCode: '01311000',
  address: 'Av. Paulista, 1000',
  profilePic: null,
  role: 'USER_ROLE',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
});

export const buildInstrument = (overrides: Partial<Instrument> = {}): Instrument => ({
  id: 7,
  slug: 'guitarra-fender-stratocaster',
  name: 'Guitarra Fender Stratocaster',
  brand: 'Fender',
  description: null,
  legend: null,
  specs: null,
  price: 5661.9,
  pixPrice: 5095.71,
  maxInstallments: 10,
  stringNum: 6,
  stock: 5,
  category: 'GUITARRA',
  isFeatured: false,
  image: 'https://images.test/stratocaster.png',
  images: [],
  rating: { average: 0, count: 0 },
  archived: false,
  ...overrides,
});
