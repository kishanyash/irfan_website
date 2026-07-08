export default function StatCard({ label, value, icon: Icon, loading }) {
  return (
    <div className="card-min p-5 flex items-center gap-4">
      <div className="w-11 h-11 rounded-xl bg-brand-navy/10 text-brand-navy flex items-center justify-center shrink-0">
        {Icon && <Icon className="w-5 h-5" />}
      </div>
      <div className="min-w-0">
        <div className="text-[12px] uppercase tracking-wider text-brand-ink/55 font-medium">
          {label}
        </div>
        <div className="text-2xl font-display font-semibold text-brand-navy mt-0.5">
          {loading ? '—' : value}
        </div>
      </div>
    </div>
  );
}
