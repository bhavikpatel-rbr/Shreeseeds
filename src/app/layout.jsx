import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import ClientShell from '../components/ClientShell';
import '../index.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const themeScript = `
  (function() {
    try {
      const savedTheme = localStorage.getItem('shree-seeds-theme');
      if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
      }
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
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ClientShell>
          {children}
        </ClientShell>
      </body>
    </html>
  );
}
