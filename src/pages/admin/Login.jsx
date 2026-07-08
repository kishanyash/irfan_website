import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Lock } from '../../components/Icons.jsx';

export default function Login() {
  const { session, signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (session) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const { error: err } = await signIn(email, password);
    setSubmitting(false);
    if (err) {
      setError('Incorrect email or password.');
      return;
    }
    navigate('/admin');
  };

  const inputCls =
    'mt-1.5 w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-[15px] text-brand-ink placeholder:text-brand-ink/40 focus:outline-none focus:ring-2 focus:ring-brand-navy/30 focus:border-brand-navy transition';

  return (
    <div className="min-h-screen bg-brand-mist flex items-center justify-center px-4">
      <div className="card-min bg-white p-8 sm:p-10 max-w-sm w-full">
        <div className="w-12 h-12 rounded-2xl bg-brand-navy/10 text-brand-navy flex items-center justify-center">
          <Lock className="w-5 h-5" />
        </div>
        <h1 className="mt-5 font-display font-semibold text-brand-navy text-2xl">
          Admin sign in
        </h1>
        <p className="mt-1.5 text-sm text-brand-ink/60">
          Real Guard Safe & Security System
        </p>

        <form onSubmit={handleSubmit} className="mt-7 grid gap-4">
          <label className="block">
            <span className="text-[13px] font-medium text-brand-ink/75">Email</span>
            <input
              type="email"
              required
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputCls}
            />
          </label>
          <label className="block">
            <span className="text-[13px] font-medium text-brand-ink/75">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputCls}
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary mt-2 w-full disabled:opacity-60 disabled:cursor-wait"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}
