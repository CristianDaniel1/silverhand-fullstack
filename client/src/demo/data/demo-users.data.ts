import { DEMO_ACCOUNT } from '@/shared/constants/demo.constants';
import type { DemoUser } from '../interfaces/demo-db.interface';

const CREATED_AT = '2026-01-15T12:00:00.000Z';

const customer = (
  id: string,
  name: string,
  email: string,
  zipCode: string,
  address: string,
  cpf: string,
): DemoUser => ({
  id,
  name,
  email,
  password: DEMO_ACCOUNT.password,
  cpf,
  phoneNumber: null,
  zipCode,
  address,
  profilePic: null,
  role: 'USER_ROLE',
  createdAt: CREATED_AT,
  updatedAt: CREATED_AT,
});

/** Id of the demo account, signed in when the demo starts. */
export const DEMO_USER_ID = '00000000-0000-4000-8000-000000000001';

/**
 * The demo account (an admin, so every screen is reachable) and a few made-up customers,
 * so the admin's users and orders are not empty. All names and e-mails are fictional.
 */
export const DEMO_USERS: DemoUser[] = [
  {
    id: DEMO_USER_ID,
    name: DEMO_ACCOUNT.name,
    email: DEMO_ACCOUNT.email,
    password: DEMO_ACCOUNT.password,
    cpf: '52998224725',
    phoneNumber: '11987654321',
    zipCode: '01311000',
    address: 'Avenida Paulista, 1000, Bela Vista, São Paulo - SP',
    profilePic: null,
    role: 'ADMIN_ROLE',
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
  },
  customer(
    '00000000-0000-4000-8000-000000000002',
    'Kerry Eurodyne',
    'kerry@demo.silverhand.dev',
    '22041001',
    'Avenida Atlântica, 2077, Copacabana, Rio de Janeiro - RJ',
    '11144477735',
  ),
  customer(
    '00000000-0000-4000-8000-000000000003',
    'Rogue Amendiares',
    'rogue@demo.silverhand.dev',
    '80010000',
    'Rua XV de Novembro, 300, Centro, Curitiba - PR',
    '39053344705',
  ),
  customer(
    '00000000-0000-4000-8000-000000000004',
    'Nancy Hartley',
    'nancy@demo.silverhand.dev',
    '40020000',
    'Avenida Sete de Setembro, 45, Centro, Salvador - BA',
    '15350946056',
  ),
];
