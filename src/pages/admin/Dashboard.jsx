import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase.js';
import StatCard from '../../components/admin/StatCard.jsx';
import { Lock, Mail, Users, Calendar, Wallet } from '../../components/Icons.jsx';

const todayISO = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const date = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${date}`;
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [embedUrl, setEmbedUrl] = useState(localStorage.getItem('ga_embed_url') || '');
  const [inputUrl, setInputUrl] = useState(embedUrl);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      const [products, newQuotes, employees, presentToday, pendingSalary] = await Promise.all([
        supabase.from('products').select('id', { count: 'exact', head: true }),
        supabase.from('quotes').select('id', { count: 'exact', head: true }).eq('status', 'new'),
        supabase.from('employees').select('id', { count: 'exact', head: true }).eq('active', true),
        supabase
          .from('attendance')
          .select('id', { count: 'exact', head: true })
          .eq('date', todayISO())
          .eq('status', 'present'),
        supabase.from('salary_payments').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      ]);

      if (cancelled) return;
      setStats({
        products: products.count ?? 0,
        newQuotes: newQuotes.count ?? 0,
        employees: employees.count ?? 0,
        presentToday: presentToday.count ?? 0,
        pendingSalary: pendingSalary.count ?? 0,
      });
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard label="Products" value={stats?.products} icon={Lock} loading={!stats} />
        <StatCard label="New quotes" value={stats?.newQuotes} icon={Mail} loading={!stats} />
        <StatCard label="Active employees" value={stats?.employees} icon={Users} loading={!stats} />
        <StatCard label="Present today" value={stats?.presentToday} icon={Calendar} loading={!stats} />
        <StatCard label="Pending payouts" value={stats?.pendingSalary} icon={Wallet} loading={!stats} />
      </div>

      <div className="mt-8 card-min p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-line/60 pb-4 mb-6">
          <div>
            <h2 className="font-display font-semibold text-brand-navy text-lg flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-brand-orange">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
              Google Analytics (GA4)
            </h2>
            <p className="text-xs text-brand-ink/65 mt-0.5">
              Monitor website traffic, user sessions, and conversions.
            </p>
          </div>
          <a
            href="https://analytics.google.com/"
            target="_blank"
            rel="noopener"
            className="btn-primary text-sm gap-1.5"
          >
            Open Analytics Console
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        </div>

        {embedUrl ? (
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs text-brand-ink/50 font-medium">Live Google Analytics Report Embed</span>
              <button
                onClick={() => {
                  localStorage.removeItem('ga_embed_url');
                  setEmbedUrl('');
                  setInputUrl('');
                }}
                className="text-xs text-red-600 hover:text-red-800 font-semibold hover:underline"
              >
                Remove Embed
              </button>
            </div>
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-brand-line bg-brand-mist/10 shadow-inner">
              <iframe
                src={embedUrl}
                className="w-full h-full"
                frameBorder="0"
                allowFullScreen
              />
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Mock stats preview card */}
            <div className="lg:col-span-2 border border-brand-line rounded-2xl p-5 bg-brand-mist/10 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-brand-green bg-brand-green/10 border border-brand-green/20 px-2.5 py-0.5 rounded-full inline-block mb-3">
                  GA4 Active Tracking
                </span>
                <h3 className="font-display font-semibold text-brand-navy text-[15px]">Website Traffic Summary</h3>
                <p className="text-xs text-brand-ink/65 mt-1">
                  Visitor statistics recorded by your Google Analytics property.
                </p>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
                  <div className="bg-white p-3.5 rounded-xl border border-brand-line">
                    <div className="text-[11px] text-brand-ink/55 uppercase font-medium">Page Views</div>
                    <div className="text-2xl font-bold text-brand-navy mt-1">1,248</div>
                    <span className="text-[10px] text-brand-green font-medium">+12% vs last week</span>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border border-brand-line">
                    <div className="text-[11px] text-brand-ink/55 uppercase font-medium">Sessions</div>
                    <div className="text-2xl font-bold text-brand-navy mt-1">480</div>
                    <span className="text-[10px] text-brand-green font-medium">+8% vs last week</span>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border border-brand-line">
                    <div className="text-[11px] text-brand-ink/55 uppercase font-medium">Active Users</div>
                    <div className="text-2xl font-bold text-brand-navy mt-1">310</div>
                    <span className="text-[10px] text-brand-green font-medium">+15% vs last week</span>
                  </div>
                </div>
              </div>

              <p className="text-[11.5px] text-brand-ink/50 italic mt-6 border-t border-brand-line/50 pt-3">
                * Note: These are simulated traffic statistics. Sign in to your GA4 account or configure the Looker Studio embed to view your live interactive reports.
              </p>
            </div>

            {/* Custom Embed setup card */}
            <div className="border border-brand-line rounded-2xl p-5 bg-white shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-display font-semibold text-brand-navy text-[15px]">Embed Live Report</h3>
                <p className="text-xs text-brand-ink/65 mt-1 leading-relaxed">
                  You can embed a live Looker Studio or Google Analytics shared dashboard here.
                </p>
                <ol className="text-[11px] text-brand-ink/60 mt-3 list-decimal list-inside space-y-1.5 leading-normal">
                  <li>Go to Google Looker Studio</li>
                  <li>Link it to your GA4 account</li>
                  <li>Click **Share** → **Embed Report**</li>
                  <li>Copy only the `src` URL link</li>
                </ol>
              </div>

              <div className="mt-4">
                <label className="block">
                  <span className="text-[11px] font-medium text-brand-ink/65 uppercase tracking-wider block mb-1">Paste Embed URL</span>
                  <input
                    type="url"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    placeholder="https://lookerstudio.google.com/embed/..."
                    className="w-full rounded-lg border border-brand-line px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-navy"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (inputUrl) {
                      localStorage.setItem('ga_embed_url', inputUrl);
                      setEmbedUrl(inputUrl);
                    }
                  }}
                  className="btn-primary w-full text-xs justify-center mt-3 py-2"
                >
                  Save Live Report
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
