import localFont from 'next/font/local';

const titre = localFont({
  src: [
    { path: './fonts/cormorant-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/cormorant-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--cg',
  display: 'swap',
});

const texte = localFont({
  src: [
    { path: './fonts/dm-sans-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/dm-sans-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--dm',
  display: 'swap',
});

export const polices = `${titre.variable} ${texte.variable}`;
