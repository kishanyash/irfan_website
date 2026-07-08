import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import { useProducts } from '../../hooks/useProducts.js';
import ConfirmDialog from '../../components/admin/ConfirmDialog.jsx';
import { Plus, Edit, Trash } from '../../components/Icons.jsx';

const formatINR = (n) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

export default function Products() {
  const { rows, loading, refresh } = useProducts({ includeUnpublished: true });
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);
  const [activeTab, setActiveTab] = useState('catalog');

  const catalogProducts = rows.filter((p) => !p.is_custom);
  const customSafes = rows.filter((p) => p.is_custom);
  const activeRows = activeTab === 'catalog' ? catalogProducts : customSafes;

  const togglePublished = async (row) => {
    await supabase.from('products').update({ is_published: !row.is_published }).eq('id', row.id);
    refresh();
  };

  const handleDelete = async () => {
    if (!toDelete) return;
    setBusy(true);
    await supabase.from('products').delete().eq('id', toDelete.id);
    setBusy(false);
    setToDelete(null);
    refresh();
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 border-b border-brand-line">
        <div className="flex">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2.5 font-medium text-sm border-b-2 transition-colors -mb-[1px] ${
              activeTab === 'catalog'
                ? 'border-brand-navy text-brand-navy'
                : 'border-transparent text-brand-ink/55 hover:text-brand-navy'
            }`}
          >
            Catalog Models ({catalogProducts.length})
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`px-4 py-2.5 font-medium text-sm border-b-2 transition-colors -mb-[1px] ${
              activeTab === 'custom'
                ? 'border-brand-navy text-brand-navy'
                : 'border-transparent text-brand-ink/55 hover:text-brand-navy'
            }`}
          >
            Custom Models ({customSafes.length})
          </button>
        </div>
        <Link to="/admin/products/new" className="btn-primary text-sm self-start sm:self-auto mb-2 sm:mb-0">
          <Plus className="w-4 h-4" /> Add model
        </Link>
      </div>

      <div className="card-min overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-brand-mist text-left text-[12px] uppercase tracking-wider text-brand-ink/55 whitespace-nowrap">
              {activeTab === 'catalog' ? (
                <tr>
                  <th className="px-4 py-3 font-medium">Photo</th>
                  <th className="px-4 py-3 font-medium">Code</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Published</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              ) : (
                <tr>
                  <th className="px-4 py-3 font-medium">Photo</th>
                  <th className="px-4 py-3 font-medium">Code</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Custom Info / Blurb</th>
                  <th className="px-4 py-3 font-medium">Published</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              )}
            </thead>
            <tbody className="divide-y divide-brand-line">
              {loading && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-brand-ink/50">
                    Loading…
                  </td>
                </tr>
              )}
              {!loading && activeRows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-brand-ink/50">
                    {activeTab === 'catalog' ? 'No catalog models yet. Add your first one.' : 'No custom models yet. Add your first one.'}
                  </td>
                </tr>
              )}
              {activeRows.map((p) => (
                <tr key={p.id} className="hover:bg-brand-mist/60">
                  <td className="px-4 py-3">
                    <div className="w-12 h-12 rounded-lg bg-brand-mist overflow-hidden flex items-center justify-center">
                      {p.image_url && (
                        <img src={p.image_url} alt="" className="w-full h-full object-contain p-1" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] text-brand-ink/70">{p.code}</td>
                  <td className="px-4 py-3 font-medium text-brand-navy">{p.name}</td>
                  {activeTab === 'catalog' ? (
                    <td className="px-4 py-3">{p.price ? `₹${formatINR(p.price)}` : '—'}</td>
                  ) : (
                    <td className="px-4 py-3 text-brand-ink/70 max-w-xs truncate" title={p.blurb}>{p.blurb || '—'}</td>
                  )}
                  <td className="px-4 py-3">
                    <button
                      onClick={() => togglePublished(p)}
                      className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${
                        p.is_published
                          ? 'bg-brand-green/10 text-brand-green'
                          : 'bg-brand-ink/10 text-brand-ink/60'
                      }`}
                    >
                      {p.is_published ? 'Published' : 'Hidden'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/admin/products/${p.id}/edit`}
                        className="p-2 rounded-lg text-brand-navy hover:bg-brand-navy/10"
                        aria-label={`Edit ${p.name}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => setToDelete(p)}
                        className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                        aria-label={`Delete ${p.name}`}
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={!!toDelete}
        title={`Delete ${toDelete?.name}?`}
        body="This can't be undone."
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
        confirmLabel={busy ? 'Deleting…' : 'Delete'}
      />
    </div>
  );
}
