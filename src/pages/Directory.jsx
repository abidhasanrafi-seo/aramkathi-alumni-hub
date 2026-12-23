import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { displayUrl } from '../lib/image';

export default function Directory() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [batch, setBatch] = useState('');
  const [group, setGroup] = useState('');
  const [blood, setBlood] = useState('');
  const [page, setPage] = useState(1);
  const [failed, setFailed] = useState(new Set());
  const pageSize = 12;

  const years = [];
  const cur = new Date().getFullYear();
  for (let y = 1973; y <= cur + 3; y++) years.push(y);

  useEffect(() => { load(); }, []);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from('alumni_profiles').select('*').order('full_name', { ascending: true });
    setRows(data || []);
    setLoading(false);
  };

  const filtered = rows.filter(r => {
    if (q && !r.full_name.toLowerCase().includes(q.toLowerCase())) return false;
    if (batch && String(r.ssc_batch) !== batch) return false;
    if (group && r.educational_group !== group) return false;
    if (blood && r.blood_group !== blood) return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = filtered.slice((page-1)*pageSize, page*pageSize);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">Alumni Directory</h1>
      <div className="grid md:grid-cols-4 gap-3 mb-6">
        <input placeholder="Search by name" value={q} onChange={e=>{setQ(e.target.value);setPage(1);}} className="border border-slate-300 rounded-md px-3 py-2" />
        <select value={batch} onChange={e=>{setBatch(e.target.value);setPage(1);}} className="border border-slate-300 rounded-md px-3 py-2">
          <option value="">All Batches</option>
          {years.map(y=><option key={y} value={y}>{y}</option>)}
        </select>
        <select value={group} onChange={e=>{setGroup(e.target.value);setPage(1);}} className="border border-slate-300 rounded-md px-3 py-2">
          <option value="">All Groups</option>
          {['Science','Humanities','Business Studies','Vocational / Technical (ভোকেশনাল)','Other / Not Specified'].map(g=><option key={g} value={g}>{g}</option>)}
        </select>
        <select value={blood} onChange={e=>{setBlood(e.target.value);setPage(1);}} className="border border-slate-300 rounded-md px-3 py-2">
          <option value="">All Blood Groups</option>
          {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(b=><option key={b} value={b}>{b}</option>)}
        </select>
      </div>
      {loading ? <p>Loading...</p> : pageRows.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-slate-600 mb-4">No alumni registered yet.</p>
          <Link to="/register" className="px-6 py-2 bg-blue-900 text-white rounded-md">Register Now</Link>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageRows.map(r => (
              <div key={r.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">
                <div className="flex items-center gap-4 mb-3">
                  {r.profile_photo_url && r.show_profile_photo && !failed.has(r.id) ? (
                    <img src={displayUrl(r.profile_photo_url)} alt={r.full_name} className="w-14 h-14 rounded-full object-cover" onError={() => setFailed(prev => new Set(prev).add(r.id))} />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold">{r.full_name.charAt(0)}</div>
                  )}
                  <div>
                    <Link to={`/alumni/${r.id}`} className="font-semibold text-blue-900 hover:underline">{r.full_name}</Link>
                    <div className="text-sm text-slate-500">Batch {r.ssc_batch}</div>
                  </div>
                </div>
                <div className="text-sm text-slate-600 space-y-1">
                  <div>Group: {r.educational_group}</div>
                  {r.show_blood_group && r.blood_group && <div>Blood: {r.blood_group}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center gap-4 mt-8">
            <button disabled={page<=1} onClick={()=>setPage(p=>p-1)} className="px-4 py-2 border rounded-md disabled:opacity-40">Prev</button>
            <span className="text-sm">Page {page} of {totalPages}</span>
            <button disabled={page>=totalPages} onClick={()=>setPage(p=>p+1)} className="px-4 py-2 border rounded-md disabled:opacity-40">Next</button>
          </div>
        </>
      )}
    </div>
  );
}
