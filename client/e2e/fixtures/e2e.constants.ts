/** API of the end-to-end run (see playwright.config.ts). */
export const E2E_API_URL = 'http://localhost:3100/api/v1';

/**
 * An admin created by the seed of the e2e database (server/src/data/seed/data.ts). Accounts can
 * only become admins through another admin, so the run starts from this one.
 */
export const SEED_ADMIN = { email: 'ana.carolina@email.com', password: 'SenhaSegura123!' };

/**
 * A guitar of the seed. Tests name it instead of taking "the first one", and create instruments
 * in other categories, so tests running in parallel never change which guitar they get.
 */
export const SEED_GUITAR = {
  name: 'Guitarra Fender Stratocaster Player II - Aged Cherry Burst',
  slug: 'guitarra-fender-stratocaster-player-ii-aged-cherry-burst',
};

/** Test card the fake payment gateway approves. */
export const APPROVED_TEST_CARD = {
  number: '4242 4242 4242 4242',
  holderName: 'FA DO JOHNNY',
  expiry: '12/40',
  cvv: '123',
};
