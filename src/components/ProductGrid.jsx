import { Link } from 'react-router-dom';
import ProductCard from './ProductCard.jsx';
import { useProducts } from '../hooks/useProducts.js';
import { ArrowRight } from './Icons.jsx';

const TEASER_LIMIT = 6;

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

export default function ProductGrid() {
  const { products, loading } = useProducts();

  return (
    <section id="models" className="py-20 sm:py-24 lg:py-28">
      <div className="container-rg">
        <div className="max-w-2xl">
          <p className="eyebrow">Our range</p>
          <h2 className="section-title mt-3">
            Built to protect. Designed to last.
          </h2>
          <p className="section-sub">
            Mumbai-made. Each safe ships with full accessories
            and is backed by our local service network. Need a custom size?
            <span className="text-brand-navy font-medium"> We make those too.</span>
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
          {!loading &&
            products.slice(0, TEASER_LIMIT).map((p) => <ProductCard key={p.code} p={p} />)}
        </div>

        {!loading && products.length > 0 && (
          <div className="mt-10 text-center">
            <Link to="/products" className="btn-outline">
              View all products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
