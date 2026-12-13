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

export const metadata = {
  title: {
    default: 'Shree Seeds Tech | Premium Hybrid Seeds & Smart Agriculture',
    template: '%s | Shree Seeds Tech',
  },
  description: "Shree Seeds Tech is India's leading agricultural partner, providing next-generation hybrid seeds (Cotton, Castor, Cumin, Spices, Oil Seeds) with premium germination and high crop yield.",
  keywords: ["Shree Seeds Tech", "hybrid seeds", "agriculture", "crop seeds", "cotton seeds", "cumin seeds", "castor seeds", "high-yield seeds India"],
  icons: {
    icon: [
      {
        url: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌱</text></svg>',
        type: 'image/svg+xml',
      }
    ]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
