import { Link } from 'react-router-dom';
import { WhatsAppIcon, PhoneIcon, Mail, MapPin } from './Icons.jsx';
import {
  PHONE_DISPLAY, EMAIL, ADDRESS, CATALOGUE_PDF, buildWhatsAppLink,
} from '../data/products.js';

const QUICK = [
  ['Models', '/#models'],
  ['Why Us', '/#why'],
  ['How It Works', '/#how'],
  ['Contact', '/#contact'],
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brand-night text-white/80">
      <div className="container-rg py-16 grid gap-10 lg:gap-12 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <img src="/logo.jpg" alt="" className="w-10 h-10 rounded-md object-contain bg-white" />
            <div className="leading-tight">
              <div className="font-display font-bold text-white text-[18px]">
                REAL-GUARD<span className="text-brand-orange">®</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
                Electronic Safes & Lockers
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed max-w-sm text-white/65">
            Manufacturer of electronic, mechanical and fire-resistant safes,
            built and serviced in Mumbai.
          </p>
          <p className="mt-4 text-xs italic text-brand-orange/90">
            "a name that you can trust."
          </p>
        </div>

        {/* Quick links */}
        <div className="lg:col-span-3">
          <h4 className="font-display font-semibold text-white text-[14px] uppercase tracking-[0.18em]">
            Quick links
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK.map(([label, href, isRoute]) => (
              <li key={href}>
                {isRoute ? (
                  <Link to={href} className="hover:text-brand-orange">{label}</Link>
                ) : (
                  <a href={href} className="hover:text-brand-orange">{label}</a>
                )}
              </li>
            ))}
            <li>
              <a href={CATALOGUE_PDF} target="_blank" rel="noopener" className="hover:text-brand-orange">
                Catalogue (PDF)
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-4">
          <h4 className="font-display font-semibold text-white text-[14px] uppercase tracking-[0.18em]">
            Get in touch
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                {ADDRESS.line1},<br />
                {ADDRESS.line2}, {ADDRESS.city} — {ADDRESS.pin}
              </span>
            </li>
            <li className="flex gap-2.5">
              <PhoneIcon className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`} className="hover:text-brand-orange">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <a href={`mailto:${EMAIL}`} className="hover:text-brand-orange break-all">
                {EMAIL}
              </a>
            </li>
            <li className="flex gap-2.5">
              <WhatsAppIcon className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
              <a
                href={buildWhatsAppLink('your model')}
                target="_blank" rel="noopener"
                className="hover:text-brand-orange"
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-rg py-5 flex flex-col sm:flex-row gap-3 items-center justify-between text-[12px] text-white/50">
          <span>© {year} Real Guard Safe & Security System. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-green" />
            Made in Mumbai · India
          </span>
        </div>
      </div>
    </footer>
  );
}
