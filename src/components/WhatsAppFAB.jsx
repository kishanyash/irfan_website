import { buildWhatsAppLink } from '../data/products.js';

export default function WhatsAppFAB() {
  return (
    <a
      href={buildWhatsAppLink('your model')}
      target="_blank"
      rel="noopener"
      onClick={() => window.gtag && window.gtag('event', 'whatsapp_click', { source: 'fab' })}
      aria-label="Chat with Real Guard on WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full shadow-[0_8px_28px_-6px_rgba(22,163,74,0.6)] hover:scale-105 transition-transform animate-pulseRing"
    >
      <img src="/whatsapp.png" alt="" className="w-full h-full" />
    </a>
  );
}
