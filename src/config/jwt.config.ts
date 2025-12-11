import { registerAs } from '@nestjs/config';

export default registerAs('jwt', () => ({
  secret: process.env.JWT_SECRET || 'your-secret-key',
  expirationTime: process.env.JWT_EXPIRATION_TIME || '15m',
  refreshSecret: process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key',
  refreshExpirationTime: process.env.JWT_REFRESH_EXPIRATION_TIME || '7d',
}));
