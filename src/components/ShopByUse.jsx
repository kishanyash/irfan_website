import { Building, Lock, Flame, ArrowRight } from './Icons.jsx';

const USES = [
  {
    icon: Building,
    title: 'Home Safes',
    body: 'Compact electronic safes for jewellery, documents and cash.',
    targetCode: 'RG01',
  },
  {
    icon: Lock,
    title: 'Office Safes',
    body: 'Large, dual-locking safes for cash and confidential records.',
    targetCode: 'RG08',
  },
  {
    icon: Flame,
    title: 'Fire-Resistant',
    body: 'Fire-resistant inner chamber for irreplaceable assets.',
    targetCode: 'RG05',
  },
];

export default function ShopByUse() {
  return (
    <section id="use" className="py-16 sm:py-20 bg-brand-mist border-y border-brand-line">
      <div className="container-rg">
        <div className="max-w-2xl">
          <p className="eyebrow">Find your safe</p>
          <h2 className="section-title mt-3">Shop by use.</h2>
        </div>

        <div className="mt-10 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {USES.map(({ icon: Icon, title, body, targetCode }) => (
            <a
              key={title}
              href="#models"
              className="card-min p-6 sm:p-7 group"
              data-target={targetCode}
            >
              <div className="w-11 h-11 rounded-xl bg-brand-navy/5 text-brand-navy flex items-center justify-center mb-5 group-hover:bg-brand-orange/10 group-hover:text-brand-orange transition-colors">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-semibold text-lg text-brand-navy">{title}</h3>
              <p className="mt-1.5 text-sm text-brand-ink/65 leading-relaxed">{body}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-orange group-hover:gap-2.5 transition-all">
                View models <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
