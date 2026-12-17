import { useSearchParams } from 'react-router';
import { PAGE_PARAM } from '@/shared/constants/routes.constants';
import { ORDER_STATUS_PARAM } from '../constants/orders.constants';
import type { OrderStatus } from '../interfaces/order.interface';
import { isOrderStatus } from '../utils/order-status.utils';

const readPage = (value: string | null): number => {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
};

/** Status filter and page of the admin orders table, kept in the URL (?status=PAID&pagina=2). */
export const useStoreOrderParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const statusParam = searchParams.get(ORDER_STATUS_PARAM);
  const status = isOrderStatus(statusParam) ? statusParam : undefined;
  const page = readPage(searchParams.get(PAGE_PARAM));

  const setStatus = (nextStatus?: OrderStatus) =>
    setSearchParams((params) => {
      if (nextStatus) params.set(ORDER_STATUS_PARAM, nextStatus);
      else params.delete(ORDER_STATUS_PARAM);
      params.delete(PAGE_PARAM);
      return params;
    });

  const setPage = (nextPage: number) =>
    setSearchParams((params) => {
      params.set(PAGE_PARAM, String(nextPage));
      return params;
    });

  return { status, page, setStatus, setPage };
};
