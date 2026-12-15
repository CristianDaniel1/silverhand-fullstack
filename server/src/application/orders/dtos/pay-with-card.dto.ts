import type { CardDetails } from '../../ports/interfaces/card-details.interface.ts';

export interface PayWithCardDto {
  card: CardDetails;
  installments: number;
}
