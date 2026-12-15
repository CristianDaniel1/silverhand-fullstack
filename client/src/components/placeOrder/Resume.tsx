import type { OrderQuote } from '../../services/orders/orderQuoteFetch';
import { currencyFormatter } from '../../utils/formatting';

interface ResumeProps {
  quote: OrderQuote;
}

/** Order summary with the exact values the API will charge (Pix price). */
export const Resume = ({ quote }: ResumeProps) => (
  <div className="grid gap-3 border-y-2 px-2 py-4 text-end">
    <div className="flex justify-between">
      <div className="font-medium">Subtotal</div>
      <div>{currencyFormatter(quote.subtotal)}</div>
    </div>
    <div className="flex justify-between">
      <div className="font-medium text-emerald-600">Desconto no Pix (10%)</div>
      <div className="font-medium text-emerald-600">- {currencyFormatter(quote.discount)}</div>
    </div>
    <div className="flex justify-between">
      <div className="font-medium">Frete</div>
      <div className={quote.shippingCost ? '' : 'font-medium text-emerald-600'}>
        {quote.shippingCost ? currencyFormatter(quote.shippingCost) : 'Grátis'}
      </div>
    </div>
    <div className="flex justify-between">
      <div className="font-medium">Total</div>
      <div className="font-semibold">{currencyFormatter(quote.total)}</div>
    </div>
  </div>
);
