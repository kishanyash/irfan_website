import { useState } from 'react';
import {
  WhatsAppIcon, PhoneIcon, MapPin, Mail, ArrowRight,
} from './Icons.jsx';
import {
  PHONE_DISPLAY, SECONDARY_PHONES, EMAIL, ADDRESS,
  WHATSAPP_NUMBER, buildWhatsAppLink,
} from '../data/products.js';
import { supabase } from '../lib/supabase.js';
import { useProducts } from '../hooks/useProducts.js';

const QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
  `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Real%20Guard%20Safe`
)}`;

export default function ContactForm() {
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState(null);
  const { products, customModels } = useProducts();
  const allModels = [...products, ...customModels];

  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    const form = new FormData(e.currentTarget);
    try {
      const { error: err } = await supabase.from('quotes').insert({
        name: form.get('name'),
        phone: form.get('phone'),
        city: form.get('city') || null,
        requirement: form.get('requirement') || null,
        preferred_contact: form.get('preferred') || 'WhatsApp',
        product_code: form.get('product_code') || null,
      });
      if (err) throw err;
      setState('sent');
      window.gtag && window.gtag('event', 'contact_form_submit');
    } catch (err) {
      setError(err.message);
      setState('error');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="container-rg grid lg:grid-cols-12 gap-10">
        {/* Left — Form */}
        <div className="lg:col-span-7">
          <p className="eyebrow">Get a quote</p>
          <h2 className="section-title mt-3">Tell us what you need.</h2>
          <p className="section-sub">
            Quick form. We respond on WhatsApp within business hours.
          </p>

          {state === 'sent' ? (
            <div className="mt-8 card-min p-8 bg-brand-green/5 border-brand-green/30">
              <h3 className="font-display font-semibold text-brand-navy text-xl">
                Thank you — we'll respond within business hours.
              </h3>
              <p className="mt-2 text-brand-ink/70">
                For an instant reply, message us on WhatsApp.
              </p>
              <a
                href={buildWhatsAppLink('your model')}
                target="_blank"
                rel="noopener"
                className="btn-primary mt-5"
              >
                <WhatsAppIcon className="w-4 h-4" /> Start WhatsApp chat
              </a>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-8 grid gap-4" aria-label="Quick enquiry form">
              <Field label="Name" name="name" required />
              <Field label="Phone" name="phone" type="tel" required pattern="[0-9+\s\-]{8,}" />
              <Field label="City" name="city" />
              <label className="block">
                <span className="text-[13px] font-medium text-brand-ink/75">
                  Which product?
                </span>
                <select
                  name="product_code"
                  defaultValue=""
                  className="mt-1.5 w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-[15px] text-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-navy/30 focus:border-brand-navy transition"
                >
                  <option value="">General enquiry</option>
                  {allModels.map((m) => (
                    <option key={m.code} value={m.code}>
                      {m.code !== m.name ? `${m.code} — ${m.name}` : m.name}
                    </option>
                  ))}
                </select>
              </label>
              <Field label="Requirement" name="requirement" textarea />
              <fieldset className="mt-1">
                <legend className="text-[13px] font-medium text-brand-ink/70 mb-2">
                  Preferred contact
                </legend>
                <div className="flex gap-5">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="preferred" value="WhatsApp" defaultChecked
                      className="text-brand-orange focus:ring-brand-orange" />
                    WhatsApp
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="radio" name="preferred" value="Call"
                      className="text-brand-orange focus:ring-brand-orange" />
                    Call
                  </label>
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={state === 'sending'}
                className="btn-primary mt-2 disabled:opacity-60 disabled:cursor-wait"
              >
                {state === 'sending' ? 'Sending…' : (
                  <>Send Enquiry <ArrowRight className="w-4 h-4" /></>
                )}
              </button>

              {state === 'error' && (
                <p className="text-sm text-red-600 mt-1">
                  Couldn't send — please WhatsApp us directly. ({error})
                </p>
              )}
              <p className="text-[11.5px] text-brand-ink/50 mt-1">
                By submitting, you agree to be contacted about your enquiry.
              </p>
            </form>
          )}
        </div>

        {/* Right — Contact card */}
        <aside className="lg:col-span-5">
          <div className="rounded-3xl bg-brand-navy text-white p-7 sm:p-8 shadow-cardHover">
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/60 font-semibold">
              Direct contact
            </p>
            <h3 className="font-display font-semibold text-2xl mt-2">
              Or reach us instantly.
            </h3>

            {/* QR */}
            <div className="mt-6 flex items-start gap-5">
              <div className="bg-white p-2 rounded-xl">
                <img
                  src={QR_URL}
                  alt="Scan to WhatsApp Real Guard Safe"
                  width="120" height="120"
                  className="w-[120px] h-[120px]"
                />
              </div>
              <div className="text-sm leading-relaxed">
                <div className="text-white/75 text-[12px] uppercase tracking-wider font-semibold mb-1">
                  Scan to WhatsApp
                </div>
                <a
                  href={buildWhatsAppLink('your model')}
                  target="_blank" rel="noopener"
                  className="inline-flex items-center gap-1.5 font-medium hover:text-brand-orange"
                >
                  <WhatsAppIcon className="w-4 h-4 text-brand-green" /> {PHONE_DISPLAY}
                </a>
                {SECONDARY_PHONES.map((p) => (
                  <a
                    key={p.tel}
                    href={`tel:${p.tel}`}
                    className="block text-white/75 hover:text-white text-[13px] mt-0.5"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
            </div>

            <ul className="mt-7 space-y-3 text-sm">
              <li className="flex gap-3">
                <PhoneIcon className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`} className="hover:text-brand-orange">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <a href={`mailto:${EMAIL}`} className="hover:text-brand-orange break-all">
                  {EMAIL}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-white/85 leading-relaxed">
                  {ADDRESS.line1},<br />
                  {ADDRESS.line2}, {ADDRESS.city} — {ADDRESS.pin}
                </span>
              </li>
            </ul>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${ADDRESS.line1}, ${ADDRESS.line2}, ${ADDRESS.city} ${ADDRESS.pin}`
              )}`}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-brand-orange pt-4 border-t border-white/10 w-full"
            >
              View on Google Maps <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-3xl bg-brand-mist/40 border border-brand-line/60 p-6 mt-6">
            <h4 className="font-display font-semibold text-brand-navy text-[13.5px] uppercase tracking-wider">
              Business Hours & Support
            </h4>
            <div className="mt-3 text-sm text-brand-ink/75 space-y-2.5">
              <div className="flex justify-between border-b border-brand-line/40 pb-2">
                <span>Monday – Saturday</span>
                <span className="font-medium text-brand-navy">10:00 AM – 7:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-brand-line/40 pb-2">
                <span>Sunday</span>
                <span className="text-red-500 font-semibold">Closed</span>
              </div>
              <p className="text-[11.5px] text-brand-ink/55 leading-relaxed pt-1">
                * WhatsApp messages sent outside working hours will be answered first thing the next business morning.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', required, pattern, textarea }) {
  const cls =
    'mt-1.5 w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-[15px] text-brand-ink placeholder:text-brand-ink/40 focus:outline-none focus:ring-2 focus:ring-brand-navy/30 focus:border-brand-navy transition';
  return (
    <label className="block">
      <span className="text-[13px] font-medium text-brand-ink/75">
        {label}{required && <span className="text-brand-orange"> *</span>}
      </span>
      {textarea ? (
        <textarea name={name} rows={4} required={required} className={cls} />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          pattern={pattern}
          className={cls}
        />
      )}
    </label>
  );
}
