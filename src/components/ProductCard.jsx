import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { WhatsAppIcon, ArrowRight } from './Icons.jsx';
import SpecsAccordion from './SpecsAccordion.jsx';
import { buildWhatsAppLink } from '../data/products.js';

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

export default function ProductCard({ p }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const onClick = () =>
    window.gtag && window.gtag('event', 'whatsapp_click', { source: 'card', model: p.code });

  const handleCardClick = (e) => {
    if (e.target.closest('button') || e.target.closest('a')) {
      return;
    }
    navigate(`/products/${p.code}`);
  };

  const images = p.image_urls && Array.isArray(p.image_urls) && p.image_urls.length > 0
    ? p.image_urls
    : (p.image_url ? [p.image_url] : []);

  const handlePrev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <article className="card-min flex flex-col overflow-hidden group cursor-pointer" onClick={handleCardClick}>
      {/* Photo */}
      <div className="relative aspect-[4/5] product-photo-bg overflow-hidden select-none">
        {images.length > 0 ? (
          <img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`${p.code} locker — ${(p.type || '').toLowerCase()}`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-[1.02] animate-rise"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-brand-ink/40">
            No image available
          </div>
        )}

        {p.image_note && (
          <span className="absolute top-3 left-3 text-[10px] font-medium uppercase tracking-wider bg-white/95 text-brand-ink/60 px-2 py-0.5 rounded-full border border-brand-line z-10">
            Image pending
          </span>
        )}

        {images.length > 1 && (
          <>
            {/* Navigation Chevrons */}
            <button
              onClick={handlePrev}
              type="button"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-brand-navy flex items-center justify-center shadow transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-105 active:scale-95"
              aria-label="Previous image"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              type="button"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-brand-navy flex items-center justify-center shadow transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-105 active:scale-95"
              aria-label="Next image"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

            {/* Dot Indicators */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 bg-white/60 backdrop-blur-[2px] px-2 py-1 rounded-full border border-white/40">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setCurrentIndex(idx);
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? 'bg-brand-navy w-3.5' : 'bg-brand-navy/30 hover:bg-brand-navy/60'
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Body */}
      <div className="px-5 sm:px-6 py-5 flex-1 flex flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-[11px] tracking-wider text-brand-ink/55">
            {p.code}
          </span>
          <span className="text-[11px] uppercase tracking-wider font-semibold text-brand-navy/70">
            {p.type}
          </span>
        </div>
        <h3 className="mt-1 font-display font-semibold text-lg text-brand-navy leading-snug">
          <Link to={`/products/${p.code}`} className="hover:text-brand-orange transition-colors">
            {p.name}
          </Link>
        </h3>

        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-sm text-brand-ink/65">{p.capacity}</span>
          <span className="font-display font-semibold text-brand-orange text-lg">
            ₹{formatINR(p.price)}
          </span>
        </div>

        <p className="mt-3 text-[13.5px] text-brand-ink/65 leading-relaxed flex-1">
          {p.feature}
        </p>

        {/* CTA */}
        <a
          href={buildWhatsAppLink(p.code)}
          target="_blank"
          rel="noopener"
          onClick={onClick}
          className="btn-primary mt-5 w-full"
          aria-label={`Enquire about ${p.code} on WhatsApp`}
        >
          <WhatsAppIcon className="w-4 h-4" /> Enquire on WhatsApp
        </a>

        {/* Specs & Details Link */}
        <Link
          to={`/products/${p.code}`}
          className="mt-4 pt-3 border-t border-brand-line w-full flex items-center justify-between text-sm font-medium text-brand-navy hover:text-brand-orange transition-colors"
        >
          <span>View specs & details</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
