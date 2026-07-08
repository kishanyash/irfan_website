import { buildWhatsAppLink } from '../data/products.js';
import { useProducts } from '../hooks/useProducts.js';
import { ArrowRight } from './Icons.jsx';

export default function CustomStrip() {
  const { customModels } = useProducts();

  const onClick = (label) =>
    window.gtag && window.gtag('event', 'whatsapp_click', { source: 'custom-strip', model: label });

  if (customModels.length === 0) return null;

  return (
    <section className="py-20 bg-brand-mist border-y border-brand-line">
      <div className="container-rg">
        <div className="max-w-2xl">
          <p className="eyebrow">Beyond the catalogue</p>
          <h2 className="section-title mt-3">You think it, we made it.</h2>
          <p className="section-sub">
            Cash-drop boxes, low-profile vaults, double-cabinet builds — we
            engineer safes around your space and workflow.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {customModels.map((c) => (
            <article key={c.code} className="card-min overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] product-photo-bg">
                <img
                  src={c.image_url}
                  alt={`${c.name} — Real Guard custom build`}
                  className="absolute inset-0 w-full h-full object-contain p-6"
                  loading="lazy"
                />
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <h3 className="font-display font-semibold text-lg text-brand-navy">{c.name}</h3>
                <p className="mt-1.5 text-sm text-brand-ink/65 leading-relaxed flex-1">
                  {c.blurb}
                </p>
                <a
                  href={buildWhatsAppLink(c.wa_text)}
                  target="_blank"
                  rel="noopener"
                  onClick={() => onClick(c.code)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-orange hover:gap-2.5 transition-all"
                >
                  Talk to us on WhatsApp <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
