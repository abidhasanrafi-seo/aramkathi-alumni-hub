import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminAlumni() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  useEffect(() => { load(); }, []);
  const load = async () => {
    const { data } = await supabase.from('alumni_profiles').select('*').order('created_at', { ascending: false });
    setRows(data || []);
  };
  const remove = async (id) => {
    if (!confirm('Delete this profile?')) return;
    await supabase.from('alumni_profiles').delete().eq('id', id);
    load();
  };
  const filtered = rows.filter(r => !q || r.full_name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Alumni Management</h1>
      <input placeholder="Search name" value={q} onChange={e=>setQ(e.target.value)} className="border border-slate-300 rounded-md px-3 py-2 mb-4" />
      <div className="overflow-x-auto bg-white rounded-xl shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-100"><tr><th className="p-2 text-left">Name</th><th className="p-2 text-left">Batch</th><th className="p-2 text-left">Group</th><th className="p-2 text-left">Actions</th></tr></thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} className="border-t border-slate-200">
                <td className="p-2">{r.full_name}</td>
                <td className="p-2">{r.ssc_batch}</td>
                <td className="p-2">{r.educational_group}</td>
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
