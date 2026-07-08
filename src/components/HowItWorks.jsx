const STEPS = [
  {
    n: '01',
    title: 'Tell us',
    body: 'Send the model & size on WhatsApp — we reply within business hours.',
  },
  {
    n: '02',
    title: 'Get a quote',
    body: 'Final pricing and delivery timeline, often within the same day.',
  },
  {
    n: '03',
    title: 'Delivered & installed',
    body: '3–5 days across Mumbai. Door-to-door, fully installed by our team.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 sm:py-24 bg-brand-mist border-y border-brand-line">
      <div className="container-rg">
        <div className="max-w-2xl">
          <p className="eyebrow">From enquiry to install</p>
          <h2 className="section-title mt-3">Three simple steps.</h2>
        </div>

        <div className="mt-12 grid gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative">
              <div className="font-display font-bold text-[clamp(48px,7vw,72px)] leading-none text-brand-navy/10 select-none">
                {s.n}
              </div>
              <h3 className="mt-2 font-display font-semibold text-xl text-brand-navy">
                {s.title}
              </h3>
              <p className="mt-2 text-[14.5px] text-brand-ink/65 leading-relaxed max-w-sm">
                {s.body}
              </p>
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-10 right-0 w-12 h-px bg-gradient-to-r from-brand-navy/30 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
