import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';
import EmployeeForm from './EmployeeForm.jsx';
import ConfirmDialog from '../../components/admin/ConfirmDialog.jsx';
import { Plus, Edit, Trash } from '../../components/Icons.jsx';

const formatINR = (n) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);

export default function Employees() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | {} (new) | employee
  const [toDelete, setToDelete] = useState(null);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from('employees').select('*').order('name');
    setRows(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async () => {
    await supabase.from('employees').delete().eq('id', toDelete.id);
    setToDelete(null);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-brand-ink/60">{rows.length} employee{rows.length === 1 ? '' : 's'}</p>
        <button onClick={() => setEditing({})} className="btn-primary text-sm">
          <Plus className="w-4 h-4" /> Add employee
        </button>
      </div>

      <div className="card-min overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-sm">
            <thead className="bg-brand-mist text-left text-[12px] uppercase tracking-wider text-brand-ink/55 whitespace-nowrap">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Phone</th>
                <th className="px-4 py-3 font-medium">Monthly salary</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-line">
              {loading && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-brand-ink/50">Loading…</td>
                </tr>
              )}
              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-brand-ink/50">
                    No employees yet. Add your first one.
                  </td>
                </tr>
              )}
              {rows.map((e) => (
                <tr key={e.id} className="hover:bg-brand-mist/60">
                  <td className="px-4 py-3 font-medium text-brand-navy">{e.name}</td>
                  <td className="px-4 py-3">{e.role || '—'}</td>
                  <td className="px-4 py-3">{e.phone || '—'}</td>
                  <td className="px-4 py-3">₹{formatINR(e.monthly_salary)}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${e.active ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-ink/10 text-brand-ink/60'}`}>
                      {e.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditing(e)} className="p-2 rounded-lg text-brand-navy hover:bg-brand-navy/10" aria-label={`Edit ${e.name}`}>
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => setToDelete(e)} className="p-2 rounded-lg text-red-600 hover:bg-red-50" aria-label={`Delete ${e.name}`}>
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

      {editing !== null && (
        <EmployeeForm
          employee={editing.id ? editing : null}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            load();
          }}
        />
      )}

      <ConfirmDialog
        open={!!toDelete}
        title={`Delete ${toDelete?.name}?`}
        body="This also removes their attendance and salary history. This can't be undone."
        onCancel={() => setToDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
