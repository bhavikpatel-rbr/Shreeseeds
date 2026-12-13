// Shared scroll-reveal animation props for section components.
export const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 },
});

/** Build a WhatsApp link from settings.contact. */
export const whatsappLink = (contact, text) =>
  `https://wa.me/${contact?.whatsapp || ''}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
