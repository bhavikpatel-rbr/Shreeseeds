// Keep the admin panel (and its login page) out of search engines.
export const metadata = { robots: { index: false, follow: false } };

export default function AdminRoot({ children }) {
  return children;
}
