/** Button that moves an order to a status, as the admin sees it. */
export interface OrderStatusAction {
  label: string;
  /** Asks for confirmation first, explaining what happens. */
  confirmation?: string;
}
