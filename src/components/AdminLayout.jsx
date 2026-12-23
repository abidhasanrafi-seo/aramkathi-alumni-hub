import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Image, FileText, Settings, LogOut, Camera } from 'lucide-react';
import { useState } from 'react';

const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASSWORD || 'aramkathi-admin';

const nav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/alumni', label: 'Alumni', icon: Users },
  { to: '/admin/media', label: 'Media', icon: Image },
  { to: '/admin/memories', label: 'Memories', icon: Camera },
  { to: '/admin/blog', label: 'Blog', icon: FileText },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('admin_authed') === '1');
  const [pass, setPass] = useState('');
  const navigate = useNavigate();
  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="bg-white p-8 rounded-xl shadow-sm w-full max-w-sm">
          <h1 className="text-xl font-bold text-slate-800 mb-4">Admin Login</h1>
          <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Admin password" className="w-full border border-slate-300 rounded-md px-3 py-2 mb-3" />
          <button onClick={() => { if (pass === ADMIN_PASS) { sessionStorage.setItem('admin_authed','1'); setAuthed(true); } else alert('Wrong password'); }} className="w-full py-2 bg-blue-900 text-white rounded-md">Login</button>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen flex bg-slate-100">
      <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col">
        <div className="p-4 text-lg font-bold text-white border-b border-slate-800">Admin Panel</div>
        <nav className="flex-1 p-2 space-y-1">
          {nav.map(n => (
            <NavLink key={n.to} to={n.to} end={n.to === '/admin'}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm ${isActive ? 'bg-blue-700 text-white' : 'hover:bg-slate-800'}`}>
              <n.icon size={18} /> {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={() => { sessionStorage.removeItem('admin_authed'); setAuthed(false); navigate('/'); }} className="flex items-center gap-2 text-sm text-slate-300 hover:text-white"><LogOut size={16} /> Logout</button>
        </div>
      </aside>
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
