import cors from 'cors';
import { ACCEPTED_ORIGINS } from '../../config/envs';
import { CustomError } from '../../shared/errors/custom.error';

export const corsMiddleware = ({ acceptedOrigins = ACCEPTED_ORIGINS } = {}) =>
  cors({
    origin: (origin, callback) => {
      if (!origin || acceptedOrigins.includes(origin))
        return callback(null, true);

      return callback(CustomError.forbidden('Origem não permitida'));
    },
    credentials: true,
  });
