import 'dotenv/config';

export const jwtContants = {
  secret: process.env.JWT_SECRET as string,
  accessTokenTtl: '15m',
  refreshTokenTtl: '7d',
  refreshTokenTtlMs: 7 * 24 * 60 * 60 * 1000,
} as const;

// Shared by every auth cookie write AND by logout's clearCookie — the browser
// only drops a cookie when the clear call matches the original attributes, so
// keeping one object removes the chance of the two drifting apart.
//
// `secure` is derived from the app's own origin rather than NODE_ENV: the local
// docker stack also runs with NODE_ENV=production but is served over
// http://localhost, and a Secure cookie there would be a coin flip on browser
// behaviour. If the app is reached over https, the flag goes on.
export const authCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/',
  secure: (process.env.FRONTEND_URL ?? '').startsWith('https://'),
} as const;

export const googleOAuthConstants = {
  clientId: process.env.GOOGLE_CLIENT_ID as string,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
  callbackUrl:
    process.env.GOOGLE_CALLBACK_URL ??
    'http://localhost:8000/auth/google/callback',
  // Where the OAuth callback redirects the browser after issuing tokens.
  frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:3000',
} as const;
