import localFont from 'next/font/local';

/** Self-hosted brand fonts (SIL OFL, from @fontsource; licences in src/fonts). */
export const sans = localFont({
  src: [
    { path: '../fonts/archivo-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/archivo-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/archivo-latin-800-normal.woff2', weight: '800', style: 'normal' },
    { path: '../fonts/archivo-latin-900-normal.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
  fallback: ['Arial', 'Helvetica', 'sans-serif'],
});

export const serif = localFont({
  src: [
    { path: '../fonts/source-serif-4-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/source-serif-4-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: '../fonts/source-serif-4-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-serif',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});
