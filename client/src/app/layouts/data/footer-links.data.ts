import { catalogPath } from '@/features/catalog';
import { MY_ORDERS_ROUTE, ROUTES } from '@/shared/constants/routes.constants';
import type { FooterColumn } from '../interfaces/footer-link.interface';

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Loja',
    links: [
      { to: catalogPath({ category: 'guitarra' }), label: 'Guitarras' },
      { to: catalogPath({ category: 'contrabaixo' }), label: 'Contrabaixos' },
      { to: catalogPath({ category: 'violao' }), label: 'Violões' },
      { to: ROUTES.catalog, label: 'Todos os instrumentos' },
    ],
  },
  {
    title: 'Sua conta',
    links: [
      { to: ROUTES.profile, label: 'Minha conta' },
      { to: MY_ORDERS_ROUTE, label: 'Meus pedidos' },
      { to: ROUTES.signUp, label: 'Criar conta' },
    ],
  },
];
