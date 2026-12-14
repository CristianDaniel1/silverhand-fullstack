import { currencyFormatter } from '../../utils/formatting';
import { calculateDescount, calculateOriginalPrice } from '../../utils/priceCalculator';

interface ResumeProps {
  total: number;
}

export const Resume = ({ total }: ResumeProps) => {
  const originalFakePrice = calculateOriginalPrice(total);

  return (
    <div className="grid gap-3 border-y-2 px-2 py-4 text-end">
      <div className="flex justify-between">
        <div className="font-medium">Subtotal</div>
        <div>{originalFakePrice}</div>
      </div>
      <div className="flex justify-between">
        <div className="font-medium text-emerald-600">Desconto (10%)</div>
        <div className="font-medium text-emerald-600">
          - {calculateDescount(total / (1 - 10 / 100))}
        </div>
      </div>
      <div className="flex justify-between">
        <div className="font-medium text-emerald-600">Frete</div>
        <div className="font-medium text-emerald-600">
          <span className="line-through">- R$</span> Grátis
        </div>
      </div>
      <div className="flex justify-between">
        <div className="font-medium">Total</div>
        <div className="font-semibold">{currencyFormatter(total)}</div>
      </div>
    </div>
  );
};
