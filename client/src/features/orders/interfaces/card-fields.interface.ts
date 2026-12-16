import type { UseFormRegisterReturn } from 'react-hook-form';

/** Card inputs already registered in the parent form. */
export interface CardFieldRegistrations {
  number: UseFormRegisterReturn;
  holderName: UseFormRegisterReturn;
  expiry: UseFormRegisterReturn;
  cvv: UseFormRegisterReturn;
  /** Absent when the installments cannot change (retrying a payment). */
  installments?: UseFormRegisterReturn;
}

/** Validation messages of the card inputs. */
export interface CardFieldErrors {
  number?: string;
  holderName?: string;
  expiry?: string;
  cvv?: string;
  installments?: string;
}
