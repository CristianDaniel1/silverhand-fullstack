import { useSearchParams } from 'react-router';
import { CHECKOUT_STEP_PARAM } from '../constants/orders.constants';
import type { CheckoutStepId } from '../interfaces/checkout.interface';
import { CHECKOUT_STEPS } from '../data/checkout-steps.data';

const isCheckoutStep = (value: string | null): value is CheckoutStepId =>
  CHECKOUT_STEPS.some((step) => step.id === value);

/** Current checkout step, kept in the URL so the browser's back button goes one step back. */
export const useCheckoutStep = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const stepParam = searchParams.get(CHECKOUT_STEP_PARAM);
  const currentStep: CheckoutStepId = isCheckoutStep(stepParam) ? stepParam : 'entrega';

  const goToStep = (step: CheckoutStepId, shouldReplace = false) => {
    setSearchParams({ [CHECKOUT_STEP_PARAM]: step }, { replace: shouldReplace });
  };

  return { currentStep, goToStep };
};
