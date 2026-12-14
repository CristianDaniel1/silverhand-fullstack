import { describe, test, expect, vi } from 'vitest';
import { PORT, PUBLIC_PATH } from '../src/config/envs.ts';
import { Server } from '../src/presentation/server.ts';

vi.mock('../src/presentation/server.ts');

describe('Testing App.ts', () => {
  test('should work', async () => {
    await import('../src/app.ts');

    expect(Server).toHaveBeenCalledTimes(1);
    expect(Server).toHaveBeenCalledWith({
      port: PORT,
      publicPath: PUBLIC_PATH,
      routes: expect.any(Function),
    });

    expect(Server.prototype.start).toHaveBeenCalledWith();
  });
});
