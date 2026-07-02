import { config } from 'dotenv';
import { resolve } from 'path';

// Load env from project root (one level above backend/) so JWT_SECRET,
// DATABASE_URL, SALT_ROUND, etc. are available when the Nest app boots
// inside jest.
config({ path: resolve(__dirname, '../../.env') });

// Sensible fallbacks so a bare-metal `bun run test:e2e` at least boots.
process.env.JWT_SECRET ??= 'test-jwt-secret';
process.env.SALT_ROUND ??= '10';
