import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';

const formatINR = (n) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n || 0);
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const now = new Date();

export default function Salary() {
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [employees, setEmployees] = useState([]);
  const [payments, setPayments] = useState({}); // employee_id -> payment row
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const [history, setHistory] = useState([]);
  const [historyEmployee, setHistoryEmployee] = useState('');

  const loadPeriod = async () => {
    setLoading(true);
    const { data: emps } = await supabase.from('employees').select('*').eq('active', true).order('name');
    const { data: pay } = await supabase
      .from('salary_payments')
      .select('*')
      .eq('month', month)
      .eq('year', year);

    const byEmp = {};
    (pay ?? []).forEach((p) => {
      byEmp[p.employee_id] = p;
    });

    setEmployees(emps ?? []);
    setPayments(byEmp);
    setLoading(false);
  };

  const loadHistory = async () => {
    let query = supabase
      .from('salary_payments')
      .select('*, employees(name)')
      .order('year', { ascending: false })
      .order('month', { ascending: false })
      .limit(50);
    if (historyEmployee) query = query.eq('employee_id', historyEmployee);
    const { data } = await query;
    setHistory(data ?? []);
  };

  useEffect(() => {
    loadPeriod();
  }, [month, year]);

  useEffect(() => {
    loadHistory();
  }, [historyEmployee]);

  const generate = async (emp) => {
    setBusyId(emp.id);
    const { data } = await supabase
      .from('salary_payments')
      .insert({
        employee_id: emp.id,
        month,
        year,
        base_salary: emp.monthly_salary,
        bonus: 0,
        deductions: 0,
        status: 'pending',
      })
      .select()
      .single();
    if (data) setPayments((p) => ({ ...p, [emp.id]: data }));
    setBusyId(null);
    loadHistory();
  };

  const updateField = (empId, key, value) =>
    setPayments((p) => ({ ...p, [empId]: { ...p[empId], [key]: value } }));

  const saveAdjustments = async (empId) => {
    const p = payments[empId];
    setBusyId(empId);
    await supabase
      .from('salary_payments')
      .update({ bonus: Number(p.bonus) || 0, deductions: Number(p.deductions) || 0 })
      .eq('id', p.id);
    setBusyId(null);
    loadPeriod();
  };

  const markPaid = async (empId) => {
    const p = payments[empId];
    setBusyId(empId);
    await supabase
      .from('salary_payments')
      .update({ status: 'paid', paid_on: new Date().toISOString().slice(0, 10) })
      .eq('id', p.id);
    setBusyId(null);
    loadPeriod();
    loadHistory();
  };

  return (
    <div>
      <div className="card-min p-5 sm:p-6">
        <div className="flex flex-wrap items-end gap-4">
          <label className="block">
            <span className="text-[13px] font-medium text-brand-ink/75">Month</span>
            <select
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="mt-1.5 rounded-xl border border-brand-line bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-navy/30"
            >
              {MONTHS.map((m, i) => (
                <option key={m} value={i + 1}>{m}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-[13px] font-medium text-brand-ink/75">Year</span>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="mt-1.5 w-28 rounded-xl border border-brand-line bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-navy/30"
            />
          </label>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead className="text-left text-[12px] uppercase tracking-wider text-brand-ink/55 whitespace-nowrap">
              <tr>
                <th className="py-2 font-medium">Employee</th>
                <th className="py-2 font-medium">Base</th>
                <th className="py-2 font-medium">Bonus</th>
                <th className="py-2 font-medium">Deductions</th>
                <th className="py-2 font-medium">Net pay</th>
                <th className="py-2 font-medium">Status</th>
                <th className="py-2 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-line">
              {loading && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-brand-ink/50">Loading…</td>
                </tr>
              )}
              {!loading && employees.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-brand-ink/50">
                    No active employees. Add employees first.
                  </td>
                </tr>
              )}
              {employees.map((emp) => {
                const p = payments[emp.id];
                if (!p) {
                  return (
                    <tr key={emp.id}>
                      <td className="py-2.5 font-medium text-brand-navy">{emp.name}</td>
                      <td className="py-2.5">₹{formatINR(emp.monthly_salary)}</td>
                      <td className="py-2.5 text-brand-ink/40" colSpan={3}>Not generated for this period</td>
                      <td className="py-2.5">—</td>
                      <td className="py-2.5 text-right">
                        <button
                          onClick={() => generate(emp)}
                          disabled={busyId === emp.id}
                          className="btn-outline !px-3 !py-1.5 text-[13px] disabled:opacity-60"
                        >
                          Generate
                        </button>
                      </td>
                    </tr>
                  );
                }
                const isPaid = p.status === 'paid';
                return (
                  <tr key={emp.id}>
                    <td className="py-2.5 font-medium text-brand-navy">{emp.name}</td>
                    <td className="py-2.5">₹{formatINR(p.base_salary)}</td>
                    <td className="py-2.5">
                      <input
                        type="number"
                        disabled={isPaid}
                        value={p.bonus}
                        onChange={(e) => updateField(emp.id, 'bonus', e.target.value)}
                        onBlur={() => saveAdjustments(emp.id)}
                        className="w-24 rounded-lg border border-brand-line px-2 py-1 text-[13px] disabled:bg-brand-mist"
                      />
                    </td>
                    <td className="py-2.5">
                      <input
                        type="number"
                        disabled={isPaid}
                        value={p.deductions}
                        onChange={(e) => updateField(emp.id, 'deductions', e.target.value)}
                        onBlur={() => saveAdjustments(emp.id)}
                        className="w-24 rounded-lg border border-brand-line px-2 py-1 text-[13px] disabled:bg-brand-mist"
                      />
                    </td>
                    <td className="py-2.5 font-semibold text-brand-orange">
                      ₹{formatINR(Number(p.base_salary) + Number(p.bonus) - Number(p.deductions))}
                    </td>
                    <td className="py-2.5">
                      <span className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${isPaid ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-orange/10 text-brand-orange'}`}>
                        {isPaid ? 'Paid' : 'Pending'}
                      </span>
                    </td>
                    <td className="py-2.5 text-right">
                      {!isPaid && (
                        <button
                          onClick={() => markPaid(emp.id)}
                          disabled={busyId === emp.id}
                          className="btn-primary !px-3 !py-1.5 text-[13px] disabled:opacity-60"
                        >
                          Mark paid
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card-min p-5 sm:p-6 mt-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h3 className="font-display font-semibold text-brand-navy">Payment history</h3>
          <select
            value={historyEmployee}
            onChange={(e) => setHistoryEmployee(e.target.value)}
            className="rounded-lg border border-brand-line px-3 py-1.5 text-sm"
          >
            <option value="">All employees</option>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>{e.name}</option>
            ))}
          </select>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-[12px] uppercase tracking-wider text-brand-ink/55 whitespace-nowrap">
              <tr>
                <th className="py-2 font-medium">Period</th>
                <th className="py-2 font-medium">Employee</th>
                <th className="py-2 font-medium">Net pay</th>
                <th className="py-2 font-medium">Status</th>
                <th className="py-2 font-medium">Paid on</th>
                <th className="py-2 font-medium text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-line">
              {history.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-brand-ink/50">No records yet.</td>
                </tr>
              )}
              {history.map((h) => (
                <tr key={h.id}>
                  <td className="py-2 text-brand-ink/70">{MONTHS[h.month - 1]} {h.year}</td>
                  <td className="py-2 font-medium text-brand-navy">{h.employees?.name ?? '—'}</td>
                  <td className="py-2">₹{formatINR(h.net_pay)}</td>
                  <td className="py-2">
                    <span className={`px-2.5 py-1 rounded-full text-[12px] font-medium ${h.status === 'paid' ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-orange/10 text-brand-orange'}`}>
                      {h.status === 'paid' ? 'Paid' : 'Pending'}
                    </span>
                  </td>
                  <td className="py-2 text-brand-ink/60">{h.paid_on || '—'}</td>
                  <td className="py-2 text-right">
                    {h.status === 'paid' ? (
                      <button
                        onClick={() => setSelectedReceipt(h)}
                        className="text-brand-navy hover:text-brand-orange font-medium hover:underline text-[13px]"
                      >
                        View Receipt
                      </button>
                    ) : (
                      <span className="text-brand-ink/30 text-[13px]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-brand-navy/40 backdrop-blur-[3px] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative border border-brand-line animate-rise">
            <style>{`
              @media print {
                body * {
                  visibility: hidden;
                }
                #receipt-print-area, #receipt-print-area * {
                  visibility: visible;
                }
                #receipt-print-area {
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 100%;
                  color: black !important;
                }
              }
            `}</style>
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-brand-mist transition-colors text-brand-ink/50 hover:text-brand-navy"
              aria-label="Close modal"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Receipt Content */}
            <div id="receipt-print-area" className="space-y-6">
              {/* Header */}
              <div className="text-center border-b border-brand-line pb-4">
                <h4 className="font-display font-bold text-brand-navy text-lg tracking-wide uppercase">
                  Real Guard Safe
                </h4>
                <p className="text-[10px] text-brand-ink/60 uppercase tracking-widest font-medium mt-0.5">
                  Electronic Safes & Lockers · Mumbai
                </p>
                <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-brand-green/10 text-brand-green font-semibold text-xs border border-brand-green/20">
                  Salary Payment Receipt
                </div>
              </div>

              {/* Details */}
              <div className="text-sm space-y-3">
                <div className="flex justify-between">
                  <span className="text-brand-ink/55">Employee Name</span>
                  <span className="font-semibold text-brand-navy">{selectedReceipt.employees?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-ink/55">Payment Period</span>
                  <span className="font-medium text-brand-navy">
                    {MONTHS[selectedReceipt.month - 1]} {selectedReceipt.year}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-ink/55">Paid On Date</span>
                  <span className="font-medium text-brand-navy">{selectedReceipt.paid_on || '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-ink/55">Payment Status</span>
                  <span className="font-semibold text-brand-green">PAID</span>
                </div>
              </div>

              {/* Breakdown */}
              <div className="border-t border-b border-brand-line py-3.5 space-y-2.5 text-sm bg-brand-mist/20 px-3 rounded-2xl">
                <div className="flex justify-between">
                  <span className="text-brand-ink/65">Basic Monthly Salary</span>
                  <span>₹{formatINR(selectedReceipt.base_salary)}</span>
                </div>
                <div className="flex justify-between text-brand-green font-medium">
                  <span className="opacity-90">Bonus / Allowances</span>
                  <span>+ ₹{formatINR(selectedReceipt.bonus)}</span>
                </div>
                <div className="flex justify-between text-red-600 font-medium">
                  <span className="opacity-90">Deductions / Penalties</span>
                  <span>- ₹{formatINR(selectedReceipt.deductions)}</span>
                </div>
                <div className="flex justify-between font-bold text-brand-navy border-t border-brand-line/50 pt-2 text-base">
                  <span>Net Salary Paid</span>
                  <span>₹{formatINR(selectedReceipt.net_pay)}</span>
                </div>
              </div>

              <div className="text-center text-[11px] text-brand-ink/50 italic pt-2">
                This is a computer-generated salary receipt.
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-primary flex-1 text-sm justify-center gap-1.5"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.844 2.4 12.016a.75.75 0 0 1-.027-1.373l19.261-7.408a.75.75 0 0 1 .989.99l-7.408 19.26a.75.75 0 0 1-1.374-.028L10.156 17.28M15 9l-4.844 4.844" />
                </svg>
                Print / PDF
              </button>
              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                className="btn-outline flex-1 text-sm justify-center"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
