'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const RANK = { editor: 1, admin: 2, super_admin: 3 };

// `soon` items are planned for later phases and shown disabled for now.
const ITEMS = [
  { href: '/admin', label: 'Dashboard', min: 'editor', icon: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z' },
  { href: '/admin/pages', label: 'Pages & Sections', min: 'editor', icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8' },
  { href: '/admin/products', label: 'Products', min: 'admin', icon: 'M12 22V12M12 12C12 7 8 4 3 4c0 5 4 8 9 8ZM12 10c0-4 3-7 8-7 0 4-3 7-8 7Z' },
  { href: '/admin/inquiries', label: 'Inquiries', min: 'editor', icon: 'M22 12h-6l-2 3h-4l-2-3H2M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z' },
  { href: '/admin/media', label: 'Media', min: 'editor', icon: 'M3 3h18v18H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM21 15l-5-5L5 21' },
  { href: '/admin/replace', label: 'Find & Replace', min: 'admin', icon: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM21 21l-4.35-4.35M8 11h6' },
  { href: '/admin/history', label: 'History', min: 'admin', icon: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 3' },
  { href: '/admin/settings', label: 'Site Settings', min: 'super_admin', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-2.82-1.17l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.17-2.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 2.82 1.17l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 20.8 10H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z' },
  { href: '/admin/users', label: 'Users & Roles', min: 'super_admin', icon: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' },
];

export default function AdminNav({ role }) {
  const pathname = usePathname();
  const visible = ITEMS.filter((i) => (RANK[role] ?? 0) >= RANK[i.min]);

  return (
    <nav className="adm-nav">
      {visible.map((item) => {
        const active = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
        const icon = (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={item.icon} /></svg>
        );
        if (item.soon) {
          return (
            <span key={item.href} className="adm-nav-link is-soon" title="Coming in a later phase">
              {icon}<span>{item.label}</span><em>soon</em>
            </span>
          );
        }
        return (
          <Link key={item.href} href={item.href} className={`adm-nav-link ${active ? 'is-active' : ''}`}>
            {icon}<span>{item.label}</span>
          </Link>
        );
      })}
      <Link href="/admin/account" className={`adm-nav-link ${pathname.startsWith('/admin/account') ? 'is-active' : ''}`} style={{ marginTop: 'auto' }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0" /></svg>
        <span>My account</span>
      </Link>
      <a href="/" target="_blank" rel="noopener noreferrer" className="adm-nav-link adm-nav-external">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>
        <span>View website</span>
      </a>
    </nav>
  );
}
