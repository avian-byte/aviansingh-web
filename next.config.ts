import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';
/**
 * Content Security Policy. Next.js inlines its bootstrap scripts, so script-src keeps 'unsafe-inline' (a nonce would
 * force every page to render dynamically and lose static generation); everything else is locked to this origin, and Vercel's
 * preview toolbar. frame-ancestors, base-uri, form-action and object-src close the common
 * injection and clickjacking paths.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://vercel.live`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://vercel.live wss://ws-us3.pusher.com",
  "worker-src 'self' blob:",
  "child-src 'self' blob:",
  'frame-src https://vercel.live',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "manifest-src 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
];

const config: NextConfig = {
  // The end-to-end suite builds into .next-e2e so it never overwrites the production build.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: true,
  poweredByHeader: false,
  // Fonts for OG images and PDFs are read from disk by route handlers.
  outputFileTracingIncludes: { '/**': ['./src/fonts/og/**/*'] },
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: '/work', destination: '/track-record', permanent: true },
      { source: '/blog', destination: '/writing', permanent: true },
      { source: '/newsletter/subscribe', destination: '/newsletter', permanent: true },
      { source: '/book', destination: '/speaking#request', permanent: false },
    ];
  },
};

export default config;
