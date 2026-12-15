import type { Request, Response } from 'express';

export class HealthController {
  /** @param checkDatabase - Resolves whether the database answers. */
  constructor(private readonly checkDatabase: () => Promise<boolean>) {}

  check = async (req: Request, res: Response) => {
    const isDatabaseUp = await this.checkDatabase();

    res.status(isDatabaseUp ? 200 : 503).json({
      status: isDatabaseUp ? 'ok' : 'degraded',
      database: isDatabaseUp ? 'up' : 'down',
    });
  };
}
