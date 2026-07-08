import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { WhatsAppIcon, PhoneIcon, Download, Menu, X } from './Icons.jsx';
import {
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  CATALOGUE_PDF,
  buildWhatsAppLink,
} from '../data/products.js';

const NAV = [
  { label: 'Models', href: '/#models' },
  { label: 'Why Us', href: '/#why' },
  { label: 'How it works', href: '/#how' },
  { label: 'Contact', href: '/#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GA4 hook — fires whatsapp_click event with the source label
  const onWhatsApp = (label) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'whatsapp_click', { source: label });
    }
  };
  const onCatalogue = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'catalogue_download', { source: 'header' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur border-b border-brand-line'
          : 'bg-white/70 backdrop-blur border-b border-transparent'
      }`}
    >
      <div className="container-rg flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/logo.jpg" alt="" className="w-9 h-9 rounded-md object-contain" />
          <div className="leading-tight">
            <div className="font-display font-bold text-brand-navy text-[17px] tracking-tight">
              REAL-GUARD<span className="text-brand-orange">®</span>
            </div>
            <div className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-brand-ink/60">
              Electronic Safes & Lockers
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-brand-ink/80">
          {NAV.map((n) =>
            n.route ? (
              <Link key={n.href} to={n.href} className="hover:text-brand-navy transition-colors">
                {n.label}
              </Link>
            ) : (
              <a key={n.href} href={n.href} className="hover:text-brand-navy transition-colors">
                {n.label}
              </a>
            )
          )}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}
            className="hidden xl:inline-flex items-center gap-1.5 text-sm text-brand-ink/80 hover:text-brand-navy mr-1"
            aria-label={`Call ${PHONE_DISPLAY}`}
          >
            <PhoneIcon className="w-4 h-4" />
            {PHONE_DISPLAY}
          </a>
          <a
            href={CATALOGUE_PDF}
            target="_blank"
            rel="noopener"
            onClick={onCatalogue}
            className="btn-outline hidden md:inline-flex"
          >
            <Download className="w-4 h-4" />
            <span className="hidden lg:inline">Catalogue</span>
            <span className="lg:hidden">PDF</span>
          </a>
          <a
            href={buildWhatsAppLink('your model')}
            target="_blank"
            rel="noopener"
            onClick={() => onWhatsApp('header')}
            className="btn-primary"
            aria-label="WhatsApp for Quote"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp Quote</span>
            <span className="sm:hidden">Quote</span>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 -mr-2 text-brand-navy"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-brand-line bg-white">
          <nav className="container-rg py-4 flex flex-col gap-1">
            {NAV.map((n) =>
              n.route ? (
                <Link
                  key={n.href}
                  to={n.href}
                  onClick={() => setOpen(false)}
                  className="py-2.5 text-sm font-medium text-brand-ink/80 border-b border-brand-line last:border-0"
                >
                  {n.label}
                </Link>
              ) : (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="py-2.5 text-sm font-medium text-brand-ink/80 border-b border-brand-line last:border-0"
                >
                  {n.label}
                </a>
              )
            )}
            <div className="flex flex-col gap-2 pt-3">
              <a
                href={CATALOGUE_PDF}
                target="_blank"
                rel="noopener"
                onClick={onCatalogue}
                className="btn-outline w-full"
              >
                <Download className="w-4 h-4" /> Download Catalogue
              </a>
              <a
                href={buildWhatsAppLink('your model')}
                target="_blank"
                rel="noopener"
                onClick={() => onWhatsApp('mobile-menu')}
                className="btn-primary w-full"
              >
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp Quote
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
