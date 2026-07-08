import { Download, ArrowRight, Shield, Lock, Star, Flame, Plus } from './Icons.jsx';
import { whyUsPoints, CATALOGUE_PDF, buildWhatsAppLink } from '../data/products.js';

const ICONS = [Lock, Shield, Star, Plus, Flame];

export default function WhyUs() {
  const onPdf = () =>
    window.gtag && window.gtag('event', 'catalogue_download', { source: 'why-us' });
  const onChat = () =>
    window.gtag && window.gtag('event', 'whatsapp_click', { source: 'why-us' });

  return (
    <section id="why" className="py-20 sm:py-24 lg:py-28">
      <div className="container-rg grid lg:grid-cols-12 gap-12 items-center">
        {/* Photo */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] rounded-3xl product-photo-bg overflow-hidden border border-brand-line">
            <img
              src="/images/RG09.jpg"
              alt="Real Guard RG09 large electronic safe"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-contain p-10"
            />
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7">
          <p className="eyebrow">Why Real Guard</p>
          <h2 className="section-title mt-3">Engineered for security, not for show.</h2>
          <p className="section-sub">
            Every Real Guard safe is built on a 2 mm steel body with a 5 mm
            steel-plate door, MS Grade 2062 — the same standard used in
            commercial-grade vaults.
          </p>

          <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {whyUsPoints.map((b, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <li key={b.title} className="flex gap-3.5">
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-brand-orange/10 text-brand-orange flex items-center justify-center mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-brand-navy text-[15px]">
                      {b.title}
                    </div>
                    <p className="text-[13.5px] text-brand-ink/65 mt-1 leading-relaxed">
                      {b.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a href={CATALOGUE_PDF} target="_blank" rel="noopener" onClick={onPdf} className="btn-outline">
              <Download className="w-4 h-4" /> Get Technical Datasheet
            </a>
            <a
              href={buildWhatsAppLink('Datasheet request')}
              target="_blank"
              rel="noopener"
              onClick={onChat}
              className="btn-ghost"
            >
              Or ask on WhatsApp <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
