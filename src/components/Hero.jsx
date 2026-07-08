import { WhatsAppIcon, Download, Shield, Star } from './Icons.jsx';
import { buildWhatsAppLink, CATALOGUE_PDF, clients } from '../data/products.js';

export default function Hero() {
  const onWhatsApp = () =>
    window.gtag && window.gtag('event', 'whatsapp_click', { source: 'hero' });
  const onPdf = () =>
    window.gtag && window.gtag('event', 'catalogue_download', { source: 'hero' });

  return (
    <section id="top" className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20 overflow-hidden">
      <div className="container-rg grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Copy */}
        <div className="lg:col-span-7 animate-rise">
          <p className="eyebrow">Mumbai · Manufacturer Direct</p>
          <h1 className="mt-4 font-display font-bold text-brand-navy leading-[1.05] tracking-tightest"
              style={{ fontSize: 'clamp(36px, 6vw, 64px)' }}>
            Smart Lockers & Electronic Safes
            <span className="block text-brand-ink/85 font-semibold"
                  style={{ fontSize: 'clamp(22px, 3.4vw, 36px)' }}>
              — Made in Mumbai.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-brand-ink/70 max-w-xl leading-relaxed">
            Home · Office · Institutional. 5-Year warranty on selected models,
            custom sizes available, local installation across Mumbai.
          </p>

          <div className="mt-5 flex items-center gap-3 flex-wrap">
            <span className="pill-green"><Shield className="w-3.5 h-3.5" /> 5-Year Warranty</span>
            <span className="pill-navy">A name that you can trust.</span>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href={buildWhatsAppLink('your model')}
              target="_blank"
              rel="noopener"
              onClick={onWhatsApp}
              className="btn-primary"
            >
              <WhatsAppIcon className="w-4 h-4" /> WhatsApp for Quote
            </a>
            <a
              href={CATALOGUE_PDF}
              target="_blank"
              rel="noopener"
              onClick={onPdf}
              className="btn-outline"
            >
              <Download className="w-4 h-4" /> Download Catalogue (PDF)
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-10 pt-6 border-t border-brand-line">
            <p className="text-[11px] uppercase tracking-[0.18em] text-brand-ink/55 mb-3">
              Trusted by leading institutions
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-brand-ink/65 font-medium">
              {clients.slice(0, 7).map((c) => (
                <span key={c}>{c}</span>
              ))}
              <span className="text-brand-orange">+ many more</span>
            </div>
          </div>
        </div>

        {/* Hero photo */}
        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-3xl product-photo-bg overflow-hidden border border-brand-line">
            {/* floating animation */}
            <img
              src="/images/RG08.jpg"
              alt="Real Guard tall electronic safe with key — flagship model"
              className="absolute inset-0 w-full h-full object-contain p-8 sm:p-12 animate-floaty"
              loading="eager"
            />
            {/* corner badge */}
            <div className="absolute top-5 left-5 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-[11px] font-semibold text-brand-navy uppercase tracking-wider border border-brand-line shadow-sm">
              Flagship · RG08
            </div>
            <div className="absolute bottom-5 right-5 bg-brand-navy text-white px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1">
              <Star className="w-3 h-3 text-brand-orange" /> Bestseller
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
