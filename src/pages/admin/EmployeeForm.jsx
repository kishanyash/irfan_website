import { useState } from 'react';
import { supabase } from '../../lib/supabase.js';
import { X } from '../../components/Icons.jsx';

const inputCls =
  'mt-1.5 w-full rounded-xl border border-brand-line bg-white px-4 py-2.5 text-[14px] text-brand-ink placeholder:text-brand-ink/40 focus:outline-none focus:ring-2 focus:ring-brand-navy/30 focus:border-brand-navy transition';

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-[13px] font-medium text-brand-ink/75">{label}</span>
      {children}
    </label>
  );
}

const emptyForm = {
  name: '',
  role: '',
  phone: '',
  email: '',
  monthly_salary: '',
  date_joined: '',
  active: true,
};

export default function EmployeeForm({ employee, onClose, onSaved }) {
  const [form, setForm] = useState(employee ? { ...emptyForm, ...employee } : emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: form.name.trim(),
      role: form.role,
      phone: form.phone,
      email: form.email,
      monthly_salary: Number(form.monthly_salary) || 0,
      date_joined: form.date_joined || null,
      active: form.active,
    };

    const { error: err } = employee
      ? await supabase.from('employees').update(payload).eq('id', employee.id)
      : await supabase.from('employees').insert(payload);

    setSaving(false);
    if (err) {
      setError(err.message);
      return;
    }
    onSaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
      <div className="card-min bg-white p-6 sm:p-7 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold text-brand-navy text-lg">
            {employee ? 'Edit employee' : 'Add employee'}
          </h3>
          <button onClick={onClose} className="p-1 text-brand-ink/50 hover:text-brand-ink" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
          <Field label="Name">
            <input required value={form.name} onChange={(e) => set('name', e.target.value)} className={inputCls} />
          </Field>
          <Field label="Role / designation">
            <input value={form.role ?? ''} onChange={(e) => set('role', e.target.value)} className={inputCls} />
          </Field>
          <Field label="Phone">
            <input value={form.phone ?? ''} onChange={(e) => set('phone', e.target.value)} className={inputCls} />
          </Field>
          <Field label="Email">
            <input type="email" value={form.email ?? ''} onChange={(e) => set('email', e.target.value)} className={inputCls} />
          </Field>
          <Field label="Monthly salary (₹)">
            <input type="number" min="0" value={form.monthly_salary} onChange={(e) => set('monthly_salary', e.target.value)} className={inputCls} />
          </Field>
          <Field label="Date joined">
            <input type="date" value={form.date_joined ?? ''} onChange={(e) => set('date_joined', e.target.value)} className={inputCls} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.active} onChange={(e) => set('active', e.target.checked)} className="rounded text-brand-navy focus:ring-brand-navy/30" />
            Active
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="mt-2 flex gap-3">
            <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-60">
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button type="button" onClick={onClose} className="btn-outline">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
