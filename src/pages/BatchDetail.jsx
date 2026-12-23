import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { displayUrl } from '../lib/image';

export default function BatchDetail() {
  const { year } = useParams();
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(new Set());

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { data } = await supabase.from('alumni_profiles').select('*').eq('ssc_batch', Number(year)).order('full_name');
      setRows(data || []);
      setLoading(false);
    })();
  }, [year]);

  const filtered = rows.filter(r => !q || r.full_name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-900">Welcome to the Class of {year}</h1>
        <p className="text-lg text-slate-600 mt-2">Reconnect with Your {year} School Friends</p>
        <div className="mt-4 text-slate-700">Total Registered Students: <span className="font-bold text-blue-800">{rows.length}</span></div>
      </div>
      <div className="mb-6 max-w-md mx-auto">
        <input placeholder="Search within this batch" value={q} onChange={e=>setQ(e.target.value)} className="w-full border border-slate-300 rounded-md px-3 py-2" />
      </div>
      {loading ? <p>Loading...</p> : filtered.length === 0 ? (
        <p className="text-center text-slate-600">No alumni registered in this batch yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(r => (
            <div key={r.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                {r.profile_photo_url && r.show_profile_photo && !failed.has(r.id) ? <img src={displayUrl(r.profile_photo_url)} alt={r.full_name} className="w-12 h-12 rounded-full object-cover" onError={() => setFailed(prev => new Set(prev).add(r.id))} /> : <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 font-bold">{r.full_name.charAt(0)}</div>}
                <div>
                  <Link to={`/alumni/${r.id}`} className="font-semibold text-blue-900 hover:underline">{r.full_name}</Link>
                  <div className="text-sm text-slate-500">{r.educational_group}</div>
                </div>
              </div>
              {r.show_blood_group && r.blood_group && <div className="text-sm text-slate-600">Blood: {r.blood_group}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
