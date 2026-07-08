import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import StatCard from '../../components/admin/StatCard.jsx';
import { Lock, Mail, Users, Calendar, Wallet } from '../../components/Icons.jsx';

const todayISO = () => new Date().toISOString().slice(0, 10);

export default function Dashboard() {
  const [stats, setStats] = useState(null);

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
        <h2 className="font-display font-semibold text-brand-navy text-lg">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/admin/products/new" className="btn-outline text-sm">
            Add a product
          </Link>
          <Link to="/admin/quotes" className="btn-outline text-sm">
            View quotes
          </Link>
          <Link to="/admin/attendance" className="btn-outline text-sm">
            Mark today's attendance
          </Link>
          <Link to="/admin/salary" className="btn-outline text-sm">
            Manage salary
          </Link>
        </div>
      </div>
    </div>
  );
}
