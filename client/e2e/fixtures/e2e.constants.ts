/** API of the end-to-end run (see playwright.config.ts). */
export const E2E_API_URL = 'http://localhost:3100/api/v1';

/**
 * An admin created by the seed of the e2e database (server/src/data/seed/data.ts). Accounts can
 * only become admins through another admin, so the run starts from this one.
 */
export const SEED_ADMIN = { email: 'ana.carolina@email.com', password: 'SenhaSegura123!' };

/** Test card the fake payment gateway approves. */
export const APPROVED_TEST_CARD = {
  number: '4242 4242 4242 4242',
  holderName: 'FA DO JOHNNY',
  expiry: '12/40',
  cvv: '123',
};
