import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASSWORD || 'aramkathi-admin';

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState('');
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  const [batch, setBatch] = useState('');

  const login = () => { if (pass === ADMIN_PASS) setAuthed(true); else alert('Wrong password'); };

  useEffect(() => { if (authed) load(); }, [authed]);

  const load = async () => {
    const { data } = await supabase.from('alumni_profiles').select('*').order('created_at', { ascending: false });
    setRows(data || []);
  };

  const remove = async (id) => {
    if (!confirm('Delete this profile?')) return;
    await supabase.from('alumni_profiles').delete().eq('id', id);
    load();
  };

  if (!authed) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <h1 className="text-2xl font-bold text-blue-900 mb-4">Admin Login</h1>
        <input type="password" value={pass} onChange={e=>setPass(e.target.value)} className="w-full border border-slate-300 rounded-md px-3 py-2 mb-3" placeholder="Admin password" />
        <button onClick={login} className="w-full py-2 bg-blue-900 text-white rounded-md">Login</button>
      </div>
    );
  }

  const filtered = rows.filter(r => (!q || r.full_name.toLowerCase().includes(q.toLowerCase())) && (!batch || String(r.ssc_batch)===batch));
  const exportCsv = () => {
    const header = ['id','full_name','ssc_batch','educational_group','blood_group','mobile_number','created_at'];
    const lines = [header.join(',')].concat(filtered.map(r => header.map(h => JSON.stringify(r[h] ?? '')).join(',')));
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'alumni.csv'; a.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-blue-900">Admin Dashboard</h1>
        <button onClick={exportCsv} className="px-4 py-2 bg-blue-900 text-white rounded-md">Export CSV</button>
      </div>
      <div className="flex gap-3 mb-6">
        <input placeholder="Search name" value={q} onChange={e=>setQ(e.target.value)} className="border border-slate-300 rounded-md px-3 py-2" />
        <input placeholder="Batch" value={batch} onChange={e=>setBatch(e.target.value)} className="border border-slate-300 rounded-md px-3 py-2" />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-2 text-left">Name</th><th className="p-2 text-left">Batch</th><th className="p-2 text-left">Group</th><th className="p-2 text-left">Blood</th><th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} className="border-t border-slate-200">
                <td className="p-2">{r.full_name}</td>
                <td className="p-2">{r.ssc_batch}</td>
                <td className="p-2">{r.educational_group}</td>
                <td className="p-2">{r.blood_group || '-'}</td>
                <td className="p-2"><button onClick={()=>remove(r.id)} className="text-red-600 hover:underline">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-slate-600">Total: {filtered.length}</div>
    </div>
  );
}
