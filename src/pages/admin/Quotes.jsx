import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';

const STATUS_STYLES = {
  new: 'bg-brand-orange/10 text-brand-orange',
  contacted: 'bg-brand-navy/10 text-brand-navy',
  closed: 'bg-brand-green/10 text-brand-green',
};

export default function Quotes() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from('quotes').select('*').order('created_at', { ascending: false });
    setRows(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (row, status) => {
    setRows((r) => r.map((q) => (q.id === row.id ? { ...q, status } : q)));
    await supabase.from('quotes').update({ status }).eq('id', row.id);
  };

  return (
    <div>
      <p className="text-sm text-brand-ink/60 mb-5">{rows.length} enquir{rows.length === 1 ? 'y' : 'ies'}</p>

      <div className="card-min overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-sm">
            <thead className="bg-brand-mist text-left text-[12px] uppercase tracking-wider text-brand-ink/55 whitespace-nowrap">
              <tr>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">City</th>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Requirement</th>
                <th className="px-4 py-3 font-medium">Prefers</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-line">
              {loading && (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-brand-ink/50">Loading…</td>
                </tr>
              )}
              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-brand-ink/50">
                    No enquiries yet.
                  </td>
                </tr>
              )}
              {rows.map((q) => (
                <tr key={q.id} className="hover:bg-brand-mist/60 align-top">
                  <td className="px-4 py-3 whitespace-nowrap text-brand-ink/60">
                    {new Date(q.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                  </td>
                  <td className="px-4 py-3 font-medium text-brand-navy whitespace-nowrap">{q.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <a href={`tel:${q.phone}`} className="hover:text-brand-orange">{q.phone}</a>
                  </td>
                  <td className="px-4 py-3">{q.city || '—'}</td>
                  <td className="px-4 py-3 font-mono text-[12px]">{q.product_code || '—'}</td>
                  <td className="px-4 py-3 max-w-xs">{q.requirement || '—'}</td>
                  <td className="px-4 py-3">{q.preferred_contact}</td>
                  <td className="px-4 py-3">
                    <select
                      value={q.status}
                      onChange={(e) => updateStatus(q, e.target.value)}
                      className={`rounded-full text-[12px] font-medium px-2.5 py-1 border-0 focus:outline-none focus:ring-2 focus:ring-brand-navy/30 ${STATUS_STYLES[q.status]}`}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
