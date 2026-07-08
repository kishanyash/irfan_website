import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';
import { Check } from '../../components/Icons.jsx';

const todayISO = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const date = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${date}`;
};

const STATUS_OPTIONS = [
  { value: 'present', label: 'Present' },
  { value: 'absent', label: 'Absent' },
  { value: 'half_day', label: 'Half day' },
  { value: 'leave', label: 'Leave' },
];

const STATUS_STYLES = {
  present: 'bg-brand-green/10 text-brand-green',
  absent: 'bg-red-100 text-red-700',
  half_day: 'bg-brand-orange/10 text-brand-orange',
  leave: 'bg-brand-navy/10 text-brand-navy',
};

export default function Attendance() {
  const [date, setDate] = useState(todayISO());
  const [employees, setEmployees] = useState([]);
  const [marks, setMarks] = useState({}); // employee_id -> { status, check_in, check_out }
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [bulkIn, setBulkIn] = useState('');
  const [bulkOut, setBulkOut] = useState('');

  const [matrixDays, setMatrixDays] = useState([]);
  const [matrixData, setMatrixData] = useState([]);

  const [historyTab, setHistoryTab] = useState('weekly'); // weekly | monthly
  const [calMonth, setCalMonth] = useState(new Date().getMonth()); // 0-11
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [calEmployee, setCalEmployee] = useState(''); // employee_id, empty string for 'All'
  const [monthData, setMonthData] = useState([]);

  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y, m) => new Date(y, m, 1).getDay();

  const loadMonthData = async (y, m) => {
    const lastDay = new Date(y, m + 1, 0).getDate();
    const startStr = `${y}-${String(m + 1).padStart(2, '0')}-01`;
    const endStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
    const { data } = await supabase
      .from('attendance')
      .select('*')
      .gte('date', startStr)
      .lte('date', endStr);
    setMonthData(data ?? []);
  };

  const loadDay = async (d) => {
    setLoading(true);
    setSaved(false);
    const { data: emps } = await supabase.from('employees').select('*').eq('active', true).order('name');
    const { data: att } = await supabase.from('attendance').select('*').eq('date', d);

    const byEmp = {};
    (emps ?? []).forEach((e) => {
      const existing = (att ?? []).find((a) => a.employee_id === e.id);
      byEmp[e.id] = existing
        ? { status: existing.status, check_in: existing.check_in ?? '', check_out: existing.check_out ?? '' }
        : { status: 'present', check_in: '', check_out: '' };
    });

    setEmployees(emps ?? []);
    setMarks(byEmp);

    // Calculate last 7 calendar days ending at date `d`
    const days = [];
    const end = new Date(d);
    for (let i = 6; i >= 0; i--) {
      const day = new Date(end);
      day.setDate(end.getDate() - i);
      const year = day.getFullYear();
      const month = String(day.getMonth() + 1).padStart(2, '0');
      const dateVal = String(day.getDate()).padStart(2, '0');
      days.push(`${year}-${month}-${dateVal}`);
    }
    setMatrixDays(days);

    const { data: mAtt } = await supabase
      .from('attendance')
      .select('*')
      .in('date', days);

    setMatrixData(mAtt ?? []);
    setLoading(false);
  };

  useEffect(() => {
    loadDay(date);
  }, [date]);

  useEffect(() => {
    loadMonthData(calYear, calMonth);
  }, [calYear, calMonth]);

  const setMark = (empId, key, value) =>
    setMarks((m) => ({ ...m, [empId]: { ...m[empId], [key]: value } }));

  const applyBulkTimes = () => {
    setMarks((m) => {
      const next = { ...m };
      employees.forEach((emp) => {
        next[emp.id] = {
          ...next[emp.id],
          status: next[emp.id]?.status ?? 'present',
          check_in: bulkIn || next[emp.id]?.check_in || '',
          check_out: bulkOut || next[emp.id]?.check_out || '',
        };
      });
      return next;
    });
  };

  const handleSave = async () => {
    setSaving(true);
    const rows = employees.map((e) => ({
      employee_id: e.id,
      date,
      status: marks[e.id]?.status ?? 'present',
      check_in: marks[e.id]?.check_in || null,
      check_out: marks[e.id]?.check_out || null,
    }));
    await supabase.from('attendance').upsert(rows, { onConflict: 'employee_id,date' });
    await loadDay(date);
    await loadMonthData(calYear, calMonth);
    setSaving(false);
    setSaved(true);
  };

  const getTodaySummary = () => {
    const counts = { present: 0, absent: 0, half_day: 0, leave: 0 };
    Object.values(marks).forEach((m) => {
      if (m.status && counts[m.status] !== undefined) {
        counts[m.status]++;
      }
    });
    return counts;
  };
  const summary = getTodaySummary();

  return (
    <div>
      <div className="card-min p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-wrap gap-4 items-end">
            <label className="block">
              <span className="text-[13px] font-medium text-brand-ink/75">Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full sm:w-auto rounded-xl border border-brand-line bg-white px-4 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-navy/30 focus:border-brand-navy"
              />
            </label>

            <div className="flex flex-wrap gap-3 items-end border border-dashed border-brand-line/80 rounded-2xl p-3 bg-brand-mist/20">
              <label className="block">
                <span className="text-[11px] font-medium text-brand-ink/65 uppercase tracking-wider block mb-1">Bulk Check-in</span>
                <input
                  type="time"
                  value={bulkIn}
                  onChange={(e) => setBulkIn(e.target.value)}
                  className="rounded-lg border border-brand-line px-2.5 py-1.5 text-[13px] bg-white focus:outline-none focus:ring-1 focus:ring-brand-navy"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-medium text-brand-ink/65 uppercase tracking-wider block mb-1">Bulk Check-out</span>
                <input
                  type="time"
                  value={bulkOut}
                  onChange={(e) => setBulkOut(e.target.value)}
                  className="rounded-lg border border-brand-line px-2.5 py-1.5 text-[13px] bg-white focus:outline-none focus:ring-1 focus:ring-brand-navy"
                />
              </label>
              <button
                type="button"
                onClick={applyBulkTimes}
                disabled={!bulkIn && !bulkOut}
                className="btn-outline py-1.5 px-3.5 text-xs h-9 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Apply to all
              </button>
            </div>
          </div>

          <button onClick={handleSave} disabled={saving || loading} className="btn-primary text-sm disabled:opacity-60 self-start md:self-auto h-11 px-6">
            {saving ? 'Saving…' : saved ? <><Check className="w-4 h-4" /> Saved</> : 'Save attendance'}
          </button>
        </div>

        {/* Summary Badges */}
        <div className="flex flex-wrap gap-4 mt-5 py-3.5 border-y border-brand-line/60">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-brand-ink/50 self-center">
            Today's Summary:
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green/10 text-brand-green font-medium text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
            Present: {summary.present}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange font-medium text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            Half Day: {summary.half_day}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy/10 text-brand-navy font-medium text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-navy" />
            On Leave: {summary.leave}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-700 font-medium text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
            Absent: {summary.absent}
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm">
            <thead className="text-left text-[12px] uppercase tracking-wider text-brand-ink/55 whitespace-nowrap">
              <tr>
                <th className="py-2 font-medium">Employee</th>
                <th className="py-2 font-medium">Status</th>
                <th className="py-2 font-medium">Check-in</th>
                <th className="py-2 font-medium">Check-out</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-line">
              {loading && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-brand-ink/50">Loading…</td>
                </tr>
              )}
              {!loading && employees.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-brand-ink/50">
                    No active employees. Add employees first.
                  </td>
                </tr>
              )}
              {employees.map((e) => (
                <tr key={e.id}>
                  <td className="py-2.5 font-medium text-brand-navy">{e.name}</td>
                  <td className="py-2.5">
                    <select
                      value={marks[e.id]?.status ?? 'present'}
                      onChange={(ev) => setMark(e.id, 'status', ev.target.value)}
                      className={`rounded-full text-[12px] font-medium px-2.5 py-1 border-0 focus:outline-none focus:ring-2 focus:ring-brand-navy/30 ${STATUS_STYLES[marks[e.id]?.status ?? 'present']}`}
                    >
                      {STATUS_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-2.5">
                    <input
                      type="time"
                      value={marks[e.id]?.check_in ?? ''}
                      onChange={(ev) => setMark(e.id, 'check_in', ev.target.value)}
                      className="rounded-lg border border-brand-line px-2 py-1 text-[13px]"
                    />
                  </td>
                  <td className="py-2.5">
                    <input
                      type="time"
                      value={marks[e.id]?.check_out ?? ''}
                      onChange={(ev) => setMark(e.id, 'check_out', ev.target.value)}
                      className="rounded-lg border border-brand-line px-2 py-1 text-[13px]"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Visual History Panel */}
      <div className="card-min p-5 sm:p-6 mt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 border-b border-brand-line/60 pb-3">
          <div>
            <h3 className="font-display font-semibold text-brand-navy text-lg">Attendance History</h3>
            <p className="text-xs text-brand-ink/65 mt-0.5">
              Analyze employee attendance patterns weekly or monthly.
            </p>
          </div>

          <div className="flex border border-brand-line rounded-lg overflow-hidden self-start sm:self-auto shadow-sm">
            <button
              type="button"
              onClick={() => setHistoryTab('weekly')}
              className={`px-4 py-1.5 text-xs font-semibold transition-colors ${
                historyTab === 'weekly' ? 'bg-brand-navy text-white' : 'bg-white text-brand-ink/75 hover:bg-brand-mist/40'
              }`}
            >
              Weekly Matrix
            </button>
            <button
              type="button"
              onClick={() => setHistoryTab('monthly')}
              className={`px-4 py-1.5 text-xs font-semibold transition-colors ${
                historyTab === 'monthly' ? 'bg-brand-navy text-white' : 'bg-white text-brand-ink/75 hover:bg-brand-mist/40'
              }`}
            >
              Monthly Calendar
            </button>
          </div>
        </div>

        {historyTab === 'weekly' ? (
          <>
            <p className="text-xs text-brand-ink/65 mb-4">
              Last 7 calendar days ending at {date}. Hover dots to see timing details.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead className="text-center text-[12px] uppercase tracking-wider text-brand-ink/55 whitespace-nowrap">
                  <tr>
                    <th className="py-2 text-left font-medium">Employee</th>
                    {matrixDays.map((day) => {
                      let formatted = day;
                      try {
                        const d = new Date(day);
                        const val = d.getDate();
                        const m = d.toLocaleDateString('en-US', { month: 'short' });
                        formatted = `${val} ${m}`;
                      } catch (e) {}
                      return (
                        <th key={day} className="py-2 font-medium">
                          {formatted}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-line">
                  {employees.length === 0 && (
                    <tr>
                      <td colSpan={8} className="py-6 text-center text-brand-ink/50">
                        No active employees.
                      </td>
                    </tr>
                  )}
                  {employees.map((e) => (
                    <tr key={e.id} className="hover:bg-brand-mist/20">
                      <td className="py-3 text-left font-medium text-brand-navy">{e.name}</td>
                      {matrixDays.map((day) => {
                        const record = matrixData.find((a) => a.employee_id === e.id && a.date === day);
                        if (!record) {
                          return (
                            <td key={day} className="py-3 text-center text-brand-ink/30 font-medium" title="No record">
                              —
                            </td>
                          );
                        }
                        const styles = {
                          present: 'bg-brand-green',
                          absent: 'bg-red-500',
                          half_day: 'bg-brand-orange',
                          leave: 'bg-brand-navy',
                        };
                        const timeInfo = record.check_in || record.check_out
                          ? ` (${record.check_in || '—'} to ${record.check_out || '—'})`
                          : '';
                        const tooltip = `${STATUS_OPTIONS.find((o) => o.value === record.status)?.label ?? record.status}${timeInfo}`;
                        return (
                          <td key={day} className="py-3 text-center">
                            <div className="inline-flex items-center justify-center">
                              <span
                                className={`w-3.5 h-3.5 rounded-full ${styles[record.status] || 'bg-brand-ink/30'} inline-block shadow-sm`}
                                title={tooltip}
                              />
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-brand-line text-xs text-brand-ink/60">
              <span className="font-semibold uppercase tracking-wider text-[10px] self-center">Legend:</span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-green inline-block" /> Present
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-orange inline-block" /> Half Day
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-navy inline-block" /> Leave
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" /> Absent
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-brand-ink/40 font-bold">—</span> No Record
              </span>
            </div>
          </>
        ) : (
          <>
            {/* Filters */}
            <div className="flex flex-wrap gap-3 mb-5 items-end">
              <label className="block">
                <span className="text-[11px] font-medium text-brand-ink/65 uppercase tracking-wider block mb-1">Employee filter</span>
                <select
                  value={calEmployee}
                  onChange={(e) => setCalEmployee(e.target.value)}
                  className="rounded-lg border border-brand-line px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand-navy"
                >
                  <option value="">All employees</option>
                  {employees.map((e) => (
                    <option key={e.id} value={e.id}>{e.name}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-[11px] font-medium text-brand-ink/65 uppercase tracking-wider block mb-1">Month</span>
                <select
                  value={calMonth}
                  onChange={(e) => setCalMonth(parseInt(e.target.value))}
                  className="rounded-lg border border-brand-line px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand-navy"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <option key={i} value={i}>
                      {new Date(2000, i, 1).toLocaleDateString('en-US', { month: 'long' })}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="text-[11px] font-medium text-brand-ink/65 uppercase tracking-wider block mb-1">Year</span>
                <select
                  value={calYear}
                  onChange={(e) => setCalYear(parseInt(e.target.value))}
                  className="rounded-lg border border-brand-line px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-brand-navy"
                >
                  {[2025, 2026, 2027].map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </label>
            </div>

            {/* Calendar */}
            <div className="border border-brand-line rounded-2xl overflow-hidden bg-brand-mist/5">
              <div className="grid grid-cols-7 bg-brand-navy/5 border-b border-brand-line text-center text-[12px] font-semibold uppercase tracking-wider text-brand-ink/60 py-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-[1px] bg-brand-line">
                {Array.from({ length: getFirstDayOfMonth(calYear, calMonth) }).map((_, i) => (
                  <div key={`empty-${i}`} className="bg-white min-h-[85px] p-2" />
                ))}
                {Array.from({ length: getDaysInMonth(calYear, calMonth) }).map((_, i) => {
                  const dayNumber = i + 1;
                  const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(dayNumber).padStart(2, '0')}`;
                  const dayRecords = monthData.filter((r) => r.date === dateStr);

                  return (
                    <div key={dayNumber} className="bg-white min-h-[85px] p-2 flex flex-col justify-between hover:bg-brand-mist/10 transition-colors">
                      <span className="text-xs font-semibold text-brand-ink/50">{dayNumber}</span>
                      <div className="mt-1 flex-1 flex flex-col justify-end gap-1">
                        {calEmployee ? (
                          (() => {
                            const r = dayRecords.find((rec) => rec.employee_id === calEmployee);
                            if (!r) return null;
                            const colors = {
                              present: 'bg-brand-green/15 text-brand-green border-brand-green/30',
                              absent: 'bg-red-500/10 text-red-600 border-red-500/20',
                              half_day: 'bg-brand-orange/15 text-brand-orange border-brand-orange/30',
                              leave: 'bg-brand-navy/15 text-brand-navy border-brand-navy/30',
                            };
                            const label = STATUS_OPTIONS.find((o) => o.value === r.status)?.label ?? r.status;
                            const timeStr = r.check_in || r.check_out ? `${r.check_in || '—'}-${r.check_out || '—'}` : '';
                            return (
                              <div
                                className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${colors[r.status] || 'bg-brand-ink/5'} leading-normal`}
                                title={`${label}${timeStr ? ` (${timeStr})` : ''}`}
                              >
                                <div className="truncate font-semibold text-[9.5px]">{label}</div>
                                {timeStr && <div className="text-[8.5px] opacity-80 truncate">{timeStr}</div>}
                              </div>
                            );
                          })()
                        ) : (
                          dayRecords.length > 0 && (
                            <div className="space-y-0.5">
                              {(() => {
                                const counts = { present: 0, absent: 0, half_day: 0, leave: 0 };
                                dayRecords.forEach((r) => {
                                  if (counts[r.status] !== undefined) counts[r.status]++;
                                });
                                return (
                                  <>
                                    {counts.present > 0 && (
                                      <div className="text-[9px] font-semibold bg-brand-green/10 text-brand-green px-1.5 py-0.5 rounded truncate">
                                        P: {counts.present}
                                      </div>
                                    )}
                                    {counts.half_day > 0 && (
                                      <div className="text-[9px] font-semibold bg-brand-orange/10 text-brand-orange px-1.5 py-0.5 rounded truncate">
                                        H: {counts.half_day}
                                      </div>
                                    )}
                                    {counts.leave > 0 && (
                                      <div className="text-[9px] font-semibold bg-brand-navy/10 text-brand-navy px-1.5 py-0.5 rounded truncate">
                                        L: {counts.leave}
                                      </div>
                                    )}
                                    {counts.absent > 0 && (
                                      <div className="text-[9px] font-semibold bg-red-100 text-red-600 px-1.5 py-0.5 rounded truncate">
                                        A: {counts.absent}
                                      </div>
                                    )}
                                  </>
                                );
                              })()}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Calendar Legend */}
            <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-brand-line text-xs text-brand-ink/60">
              <span className="font-semibold uppercase tracking-wider text-[10px] self-center">Status Color Codes:</span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-brand-green/20 border border-brand-green/40 inline-block" /> Present
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-brand-orange/20 border border-brand-orange/40 inline-block" /> Half Day
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-brand-navy/20 border border-brand-navy/40 inline-block" /> Leave
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-red-500/10 border border-red-500/30 inline-block" /> Absent
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
