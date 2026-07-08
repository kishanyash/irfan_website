import { useState, useId } from 'react';
import { ChevronDown } from './Icons.jsx';

export default function SpecsAccordion({ specs }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  const rows = [
    ['Outer dimensions', specs.outer],
    ['Inner wall', specs.innerWall],
    ['Fire-resistant inner', specs.innerFR],
    ['Door passage', specs.doorPassage],
    ['Weight', specs.weight],
    ['Volume', specs.volume],
    ['Lock type', specs.lock],
    ['Accessories supplied', specs.accessories],
    ['Warranty', specs.warranty],
  ].filter(([, v]) => v);

  return (
    <div className="border-t border-brand-line">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="w-full flex items-center justify-between py-3 text-sm font-medium text-brand-navy hover:text-brand-orange transition-colors"
      >
        <span>{open ? 'Hide specs' : 'View specs'}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        id={id}
        role="region"
        className={`grid transition-all duration-300 ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <dl className="pb-4 text-[13px] divide-y divide-brand-line/70">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 gap-3 py-2">
                <dt className="text-brand-ink/55 col-span-1">{k}</dt>
                <dd className="text-brand-ink col-span-2 leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
