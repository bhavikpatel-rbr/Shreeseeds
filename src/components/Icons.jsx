// Small inline SVG icon set (stroke icons, 24x24) used across the site.
const base = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const make = (paths) =>
  function Icon({ size = 20, strokeWidth = 2, ...rest }) {
    return (
      <svg {...base} width={size} height={size} strokeWidth={strokeWidth} aria-hidden="true" {...rest}>
        {paths}
      </svg>
    );
  };

export const ArrowRight = make(<path d="M5 12h14M13 6l6 6-6 6" />);
export const ArrowUpRight = make(<path d="M7 17 17 7M8 7h9v9" />);
export const ArrowUp = make(<path d="M12 19V5M6 11l6-6 6 6" />);
export const Send = make(<><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>);
export const Phone = make(<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />);
export const Mail = make(<><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>);
export const MapPin = make(<><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>);
export const Moon = make(<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />);
export const Sun = make(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></>);
export const Close = make(<path d="M18 6 6 18M6 6l12 12" />);
export const Plus = make(<path d="M12 5v14M5 12h14" />);
export const Check = make(<path d="M20 6 9 17l-5-5" />);
export const Sparkle = make(<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5" />);
export const Chat = make(<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />);
export const Facebook = make(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />);
export const Instagram = make(<><rect width="20" height="20" x="2" y="2" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" /></>);

// Crop-category icons
export const Wheat = make(<><path d="M12 22V9" /><path d="M12 9c-2.5 0-4-1.8-4-4 2.5 0 4 1.8 4 4Zm0 0c2.5 0 4-1.8 4-4-2.5 0-4 1.8-4 4Z" /><path d="M12 14c-2.5 0-4-1.8-4-4 2.5 0 4 1.8 4 4Zm0 0c2.5 0 4-1.8 4-4-2.5 0-4 1.8-4 4Z" /><path d="M12 19c-2.5 0-4-1.8-4-4 2.5 0 4 1.8 4 4Zm0 0c2.5 0 4-1.8 4-4-2.5 0-4 1.8-4 4Z" /></>);
export const Sprout = make(<><path d="M12 22v-9" /><path d="M12 13c0-4-3-7-8-7 0 4 3 7 8 7Z" /><path d="M12 11c0-3.5 2.5-6 7-6 0 3.5-2.5 6-7 6Z" /></>);
export const Droplet = make(<><path d="M12 2.7s-6.5 7-6.5 11.3a6.5 6.5 0 0 0 13 0C18.5 9.7 12 2.7 12 2.7Z" /><path d="M9 15a3 3 0 0 0 3 3" /></>);
export const Cotton = make(<><circle cx="12" cy="9" r="3" /><circle cx="8" cy="12.5" r="3" /><circle cx="16" cy="12.5" r="3" /><path d="M12 16v6M9 19l3 3 3-3" /></>);
export const Leaf = make(<><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></>);
export const Chili = make(<><path d="M14 4c0 1.5 1 2.5 2 3" /><path d="M16 7c3 1 4 4 3 7-1.5 4.5-7 7-13 7 4-2 6-5 6-9 0-3 2-5.5 4-5Z" /></>);
export const Flask = make(<><path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3" /><path d="M7 15h10" /></>);
export const Shield = make(<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>);
export const Truck = make(<><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62L18.3 8.38A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></>);
export const Users = make(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>);

// Icons the admin can pick by name for cards, captions and contact items.
export const ICONS = {
  wheat: Wheat, sprout: Sprout, droplet: Droplet, cotton: Cotton, leaf: Leaf, chili: Chili,
  flask: Flask, shield: Shield, truck: Truck, users: Users, sparkle: Sparkle,
  phone: Phone, mail: Mail, map: MapPin, chat: Chat, check: Check,
};

export function IconByName({ name, fallback = 'sparkle', ...props }) {
  const Icon = ICONS[name] || ICONS[fallback];
  return <Icon {...props} />;
}
