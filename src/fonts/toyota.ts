import localFont from 'next/font/local';

/* ================================
   TOYOTA TYPE (DEFAULT BODY FONT)
================================ */

export const toyotaType = localFont({
  src: [
    { path: './Toyota-Type-Light.ttf', weight: '300', style: 'normal' },
    { path: './Toyota-Type.ttf', weight: '400', style: 'normal' },
    { path: './Toyota-Type-Book.ttf', weight: '500', style: 'normal' },
    { path: './Toyota-Type-Semibold.ttf', weight: '600', style: 'normal' },
    { path: './Toyota-Type-Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-toyota-type',
  display: 'swap',
});

/* ================================
   TOYOTA BOOK (SPECIAL CASE)
================================ */

export const toyotaBook = localFont({
  src: [
    { path: './Toyota-Type-Book.ttf', style: 'normal' },
    { path: './Toyota-Type-Book.ttf', weight: '500', style: 'normal' },
  ],
  variable: '--font-toyota-book',
  display: 'swap',
});

/* ================================
   TOYOTA TEXT
================================ */

export const toyotaText = localFont({
  src: [
    { path: './ToyotaText-Regular.woff', weight: '400', style: 'normal' },
    { path: './ToyotaText-Italic.woff', weight: '400', style: 'italic' },
    { path: './ToyotaText-Bold.woff', weight: '700', style: 'normal' },
    { path: './ToyotaText-BoldItalic.woff', weight: '700', style: 'italic' },
  ],
  variable: '--font-toyota-text',
  display: 'swap',
});

/* ================================
   TOYOTA DISPLAY
================================ */

export const toyotaDisplay = localFont({
  src: [
    { path: './ToyotaDisplay-Regular.woff', weight: '400', style: 'normal' },
    { path: './ToyotaDisplay-Bold.woff', weight: '700', style: 'normal' },
  ],
  variable: '--font-toyota-display',
  display: 'swap',
});

/* ================================
   TOYOTA DISPLAY LEGACY
================================ */

export const toyotaDisplayLegacy = localFont({
  src: [
    { path: './157224_ToyotaDisplay_Bd.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-toyota-display-legacy',
  display: 'swap',
});

/* ================================
   READY-TO-USE CLASS HELPERS
================================ */

export const toyotaFontClasses = {
  type: toyotaType.className,
  book: toyotaBook.className,
  text: toyotaText.className,
  display: toyotaDisplay.className,
  displayLegacy: toyotaDisplayLegacy.className,
};
