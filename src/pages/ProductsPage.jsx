import { Link } from 'react-router-dom';
import PublicLayout from '../components/PublicLayout.jsx';
import ProductCard from '../components/ProductCard.jsx';
import CustomStrip from '../components/CustomStrip.jsx';
import { useProducts } from '../hooks/useProducts.js';

function SkeletonCard() {
  return (
    <div className="card-min overflow-hidden animate-pulse">
      <div className="aspect-[4/5] bg-brand-line/40" />
      <div className="p-5 sm:p-6 space-y-3">
        <div className="h-3 w-1/3 bg-brand-line/50 rounded" />
        <div className="h-4 w-2/3 bg-brand-line/50 rounded" />
        <div className="h-3 w-full bg-brand-line/40 rounded" />
        <div className="h-9 w-full bg-brand-line/40 rounded-full" />
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const { products, loading } = useProducts();

  return (
    <PublicLayout>
      <section className="pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="container-rg">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-navy hover:text-brand-orange transition-colors mb-6"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to Home
          </Link>
          <div className="max-w-2xl">
            <p className="eyebrow">Full catalogue</p>
            <h1 className="section-title mt-3">All Real Guard safes & lockers.</h1>
            <p className="section-sub">
              Every model we manufacture, with full specifications. Mumbai-made,
              backed by our local service network.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loading &&
              Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            {!loading && products.length === 0 && (
              <p className="col-span-full text-brand-ink/60">
                No products yet — check back soon.
              </p>
            )}
            {!loading && products.map((p) => <ProductCard key={p.code} p={p} />)}
          </div>
        </div>
      </section>

      <CustomStrip />
    </PublicLayout>
  );
}
