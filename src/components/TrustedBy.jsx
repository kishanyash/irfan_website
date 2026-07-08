import { clients } from '../data/products.js';

export default function TrustedBy() {
  // Duplicate the list so the marquee loop is seamless
  const loop = [...clients, ...clients];

  return (
    <section className="py-14 border-y border-brand-line bg-white">
      <div className="container-rg">
        <p className="eyebrow text-center block">Trusted by</p>
        <p className="text-center mt-2 text-sm text-brand-ink/60">
          Selected institutions, hotels, banks and brands across India
        </p>
      </div>

      <div className="mt-8 mask-fade-x overflow-hidden">
        <div className="flex gap-10 animate-marquee whitespace-nowrap" style={{ width: 'max-content' }}>
          {loop.map((c, i) => (
            <span
              key={`${c}-${i}`}
              className="text-[14px] uppercase tracking-[0.18em] font-semibold text-brand-ink/45 shrink-0"
            >
              {c}
              <span className="ml-10 text-brand-line">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
