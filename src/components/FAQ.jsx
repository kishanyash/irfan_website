import { useState, useId } from 'react';
import { Plus } from './Icons.jsx';

const FAQS = [
  {
    q: 'Where do you deliver?',
    a: 'We deliver and install across Mumbai metro within 3–5 business days. PAN-India delivery available on request — freight quoted separately based on the model and destination.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'UPI, Paytm, NEFT / IMPS bank transfer, and cheque-on-delivery for institutional and bulk orders. GST invoice provided for all purchases.',
  },
  {
    q: 'What does the warranty cover?',
    a: 'Selected electronic models carry a 5-year warranty on the electronic mechanism. Mechanical lock-sets carry a 1-year warranty. Free service and battery support within Mumbai for warranty-period units.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const baseId = useId();

  return (
    <section className="py-20 sm:py-24 bg-brand-mist border-y border-brand-line">
      <div className="container-rg grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-4 self-start">
          <p className="eyebrow">Frequently asked</p>
          <h2 className="section-title mt-3">Quick answers.</h2>
          <p className="text-sm text-brand-ink/65 mt-4 leading-relaxed max-w-sm">
            Got questions about delivery, payments, or warranty? Here are immediate answers to our most common enquiries. Feel free to contact us for specific requirements.
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-brand-line bg-white border border-brand-line rounded-2xl shadow-sm">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            const id = `${baseId}-${i}`;
            return (
              <div key={i}>
                <button
                  className="w-full flex items-center justify-between gap-6 text-left p-5 sm:p-6 hover:bg-brand-mist/60 transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="font-display font-semibold text-brand-navy text-[16px]">
                    {f.q}
                  </span>
                  <Plus
                    className={`w-5 h-5 text-brand-orange shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}`}
                  />
                </button>
                <div
                  id={id}
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-6 text-[14.5px] text-brand-ink/70 leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
