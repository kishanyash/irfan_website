import { useEffect, useState } from 'react';
import { ArrowUp } from './Icons.jsx';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 800);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 left-5 z-40 w-11 h-11 rounded-full bg-white border border-brand-line text-brand-navy flex items-center justify-center shadow-card hover:bg-brand-navy hover:text-white hover:border-brand-navy transition-colors"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
