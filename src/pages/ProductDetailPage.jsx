import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PublicLayout from '../components/PublicLayout.jsx';
import { supabase } from '../lib/supabase.js';
import { WhatsAppIcon, ArrowRight } from '../components/Icons.jsx';
import { buildWhatsAppLink } from '../data/products.js';

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

const SPEC_ROWS = [
  ['outer', 'Outer dimensions'],
  ['innerWall', 'Inner wall'],
  ['innerFR', 'Fire-resistant inner'],
  ['doorPassage', 'Door passage'],
  ['weight', 'Weight'],
  ['volume', 'Volume'],
  ['lock', 'Lock type'],
  ['accessories', 'Accessories supplied'],
  ['warranty', 'Warranty'],
];

export default function ProductDetailPage() {
  const { code } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    setActiveImage(0);

    supabase
      .from('products')
      .select('*')
      .eq('code', code)
      .eq('is_published', true)
      .maybeSingle()
      .then(({ data }) => {
        if (cancelled) return;
        if (!data) setNotFound(true);
        else setProduct(data);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [code]);

  if (loading) {
    return (
      <PublicLayout>
        <div className="pt-32 pb-20 container-rg text-brand-ink/50">Loading…</div>
      </PublicLayout>
    );
  }

  if (notFound || !product) {
    return (
      <PublicLayout>
        <div className="pt-32 pb-20 container-rg text-center">
          <h1 className="section-title">Product not found</h1>
          <p className="section-sub mx-auto">
            This model may have been renamed or is no longer available.
          </p>
          <Link to="/products" className="btn-primary mt-6 inline-flex">
            <ArrowRight className="w-4 h-4 rotate-180" /> Back to all products
          </Link>
        </div>
      </PublicLayout>
    );
  }

  const images = Array.isArray(product.image_urls) && product.image_urls.length > 0
    ? product.image_urls
    : (product.image_url ? [product.image_url] : []);

  const specRows = SPEC_ROWS.filter(([key]) => product.specs?.[key]);
  const onWhatsAppClick = () =>
    window.gtag && window.gtag('event', 'whatsapp_click', { source: 'product-detail', model: product.code });

  return (
    <PublicLayout>
      <section className="pt-28 sm:pt-32 pb-20 sm:pb-24">
        <div className="container-rg">
          <nav className="text-sm text-brand-ink/55 flex items-center gap-1.5 flex-wrap">
            <Link to="/" className="hover:text-brand-navy">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-brand-navy">Products</Link>
            <span>/</span>
            <span className="text-brand-ink/80">{product.name}</span>
          </nav>

          <div className="mt-6 grid lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Gallery */}
            <div>
              <div className="relative aspect-[4/5] product-photo-bg rounded-2xl overflow-hidden border border-brand-line">
                {images.length > 0 ? (
                  <img
                    src={images[activeImage]}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-contain p-8"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-brand-ink/40">
                    No image available
                  </div>
                )}
                {product.image_note && (
                  <span className="absolute top-3 left-3 text-[10px] font-medium uppercase tracking-wider bg-white/95 text-brand-ink/60 px-2 py-0.5 rounded-full border border-brand-line">
                    Image pending
                  </span>
                )}
              </div>

              {images.length > 1 && (
                <div className="mt-4 flex gap-3 flex-wrap">
                  {images.map((img, i) => (
                    <button
                      key={img + i}
                      onClick={() => setActiveImage(i)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 product-photo-bg transition-colors ${
                        i === activeImage ? 'border-brand-navy' : 'border-brand-line hover:border-brand-navy/40'
                      }`}
                      aria-label={`View image ${i + 1}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-contain p-1.5" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tracking-wider text-brand-ink/55">{product.code}</span>
                {product.type && (
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-brand-navy/70">
                    {product.type}
                  </span>
                )}
              </div>
              <h1 className="mt-2 font-display font-semibold text-brand-navy text-3xl sm:text-4xl leading-tight">
                {product.name}
              </h1>

              <div className="mt-4 flex items-center gap-4 flex-wrap">
                {product.capacity && (
                  <span className="text-brand-ink/65">{product.capacity}</span>
                )}
                {product.price > 0 && (
                  <span className="font-display font-semibold text-brand-orange text-2xl">
                    ₹{formatINR(product.price)}
                  </span>
                )}
              </div>

              <p className="mt-5 text-brand-ink/70 leading-relaxed">
                {product.feature || product.blurb}
              </p>

              <a
                href={buildWhatsAppLink(product.wa_text || product.name)}
                target="_blank"
                rel="noopener"
                onClick={onWhatsAppClick}
                className="btn-primary mt-7"
              >
                <WhatsAppIcon className="w-4 h-4" /> Enquire on WhatsApp
              </a>

              {specRows.length > 0 && (
                <div className="mt-10">
                  <h2 className="font-display font-semibold text-brand-navy text-lg">
                    Specifications
                  </h2>
                  <dl className="mt-4 text-sm divide-y divide-brand-line">
                    {specRows.map(([key, label]) => (
                      <div key={key} className="grid grid-cols-3 gap-3 py-3">
                        <dt className="text-brand-ink/55 col-span-1">{label}</dt>
                        <dd className="text-brand-ink col-span-2 leading-relaxed">
                          {product.specs[key]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand-navy hover:text-brand-orange transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5 rotate-180" /> Back to all products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
