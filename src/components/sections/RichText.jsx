import React from 'react';

/**
 * Renders admin text. Words wrapped in *asterisks* get the italic serif accent:
 *   "Top-selling *hybrids*"  ->  Top-selling <span class="serif">hybrids</span>
 */
export default function RichText({ text, as: Tag = React.Fragment, accentClassName = 'serif', accentStyle, ...props }) {
  if (text == null || text === '') return null;
  const parts = String(text).split(/(\*[^*]+\*)/g).filter(Boolean);
  const children = parts.map((part, i) =>
    part.length > 2 && part.startsWith('*') && part.endsWith('*')
      ? <span key={i} className={accentClassName} style={accentStyle}>{part.slice(1, -1)}</span>
      : <React.Fragment key={i}>{part}</React.Fragment>,
  );
  return Tag === React.Fragment ? <>{children}</> : <Tag {...props}>{children}</Tag>;
}

/** Plain text with the *accent* markers removed (for alt text, titles, etc.). */
export const plainText = (text) => String(text ?? '').replace(/\*/g, '');
