import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../lib/auth';

export default function Signup() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(''); setMsg('');
    const { error: err } = await signUp(email, password);
    if (err) setError(err.message);
    else { setMsg('Account created. Please check your email to confirm, then log in.'); }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold text-blue-900 mb-4">Sign Up</h1>
      <form onSubmit={submit} className="space-y-4">
        <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full border border-slate-300 rounded-md px-3 py-2" />
        <input type="password" required minLength={6} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password (min 6 chars)" className="w-full border border-slate-300 rounded-md px-3 py-2" />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        {msg && <div className="text-green-600 text-sm">{msg}</div>}
        <button disabled={loading} className="w-full py-2 bg-blue-900 text-white rounded-md">{loading ? 'Creating...' : 'Sign Up'}</button>
      </form>
      <p className="text-sm text-slate-600 mt-4">Already have an account? <Link to="/login" className="text-blue-700 hover:underline">Login</Link></p>
    </div>
  );
}
