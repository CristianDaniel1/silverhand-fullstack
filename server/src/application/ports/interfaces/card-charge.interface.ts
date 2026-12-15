export interface CardCharge {
  providerRef: string;
  isApproved: boolean;
  last4: string;
  declineReason?: string;
}
