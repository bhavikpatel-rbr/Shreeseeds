import { Plus_Jakarta_Sans, Instrument_Serif } from 'next/font/google';
import '../index.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

// Light is the default (the logo is designed for a light background);
// dark mode only when the visitor has picked it with the toggle.
const themeScript = `
  (function() {
    try {
      var savedTheme = localStorage.getItem('shree-seeds-theme-v2');
      document.documentElement.setAttribute('data-theme', savedTheme === 'dark' ? 'dark' : 'light');
    } catch (e) {}
  })();
`;

// Fallback title for pages outside the public site (admin, errors). The public
// site's titles, descriptions, share image and icons come from (site)/layout.jsx,
// src/app/icon.png and src/app/apple-icon.png.
export const metadata = {
  title: {
    default: 'Shree Seeds Tech',
    template: '%s | Shree Seeds Tech',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${plusJakarta.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
