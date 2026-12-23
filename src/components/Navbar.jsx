import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../lib/auth';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/history', label: 'History' },
  { to: '/directory', label: 'Alumni' },
  { to: '/batches', label: 'Batches' },
  { to: '/blood-donors', label: 'Blood Donors' },
  { to: '/memories', label: 'Memories' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
  { to: '/this-site-made-by', label: 'This Site Made By' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState('en');
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const handleSignOut = async () => { await signOut(); navigate('/'); };
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-blue-900">Aramkathi Alumni Hub</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-blue-900 bg-blue-50' : 'text-slate-600 hover:text-blue-900'}`}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/register" className="ml-2 px-4 py-2 bg-blue-900 text-white rounded-md text-sm font-semibold hover:bg-blue-800">Join</Link>
          {user ? (
            <button onClick={handleSignOut} className="ml-2 p-2 text-slate-600 hover:text-blue-900" aria-label="Logout"><LogOut size={18} /></button>
          ) : (
            <Link to="/login" className="ml-2 p-2 text-slate-600 hover:text-blue-900" aria-label="Login"><LogIn size={18} /></Link>
          )}
          <button onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} className="ml-2 p-2 text-slate-600 hover:text-blue-900" aria-label="Language">
            <Globe size={18} />
          </button>
        </nav>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md text-slate-600 hover:bg-blue-50">{l.label}</NavLink>
          ))}
          <Link to="/register" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-md bg-blue-900 text-white text-center">Join</Link>
        </div>
      )}
    </header>
  );
}
