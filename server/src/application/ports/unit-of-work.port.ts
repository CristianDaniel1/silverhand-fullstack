import type { TransactionalRepositories } from './interfaces/transactional-repositories.interface.ts';

/** Runs work atomically: everything is committed together or rolled back on error. */
export abstract class UnitOfWork {
  abstract run<Result>(
    work: (repositories: TransactionalRepositories) => Promise<Result>,
  ): Promise<Result>;
}
