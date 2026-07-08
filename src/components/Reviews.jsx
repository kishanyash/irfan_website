import { Star } from './Icons.jsx';

// TODO: replace placeholder testimonials with real ones once collected
const REVIEWS = [
  {
    quote:
      "Switched our office cash safe to Real Guard last year. Solid build, and their team installed it the same week we ordered.",
    name: "Rohan",
    city: "Andheri, Mumbai",
  },
  {
    quote:
      "Asked for a custom-width safe to fit a wardrobe niche. Came out exactly as I sketched. Quality finish, clean install.",
    name: "Priya",
    city: "Bandra, Mumbai",
  },
  {
    quote:
      "Bought their fire-resistant model for our jewellery store. Service has been prompt — battery replacement, free check-up.",
    name: "Mehul",
    city: "Ghatkopar, Mumbai",
  },
];

export default function Reviews() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-rg">
        <div className="max-w-2xl">
          <p className="eyebrow">What clients say</p>
          <h2 className="section-title mt-3">Word of mouth, since 2010.</h2>
        </div>

        <div className="mt-12 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <figure
              key={i}
              className="card-min p-6 sm:p-7 flex flex-col"
            >
              <div className="flex gap-0.5 text-brand-orange mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5" />
                ))}
              </div>
              <blockquote className="text-[15px] text-brand-ink/85 leading-relaxed flex-1">
                <span className="font-display font-bold text-3xl leading-none text-brand-navy/30 align-text-top mr-1">"</span>
                {r.quote}
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-brand-line text-[13px]">
                <span className="font-semibold text-brand-navy">{r.name}</span>
                <span className="text-brand-ink/55"> · {r.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
