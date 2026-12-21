import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function BloodDonors() {
  const [rows, setRows] = useState([]);
  const [blood, setBlood] = useState('');
  const [batch, setBatch] = useState('');
  const years = []; const cur = new Date().getFullYear(); for (let y=1973;y<=cur+3;y++) years.push(y);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('alumni_profiles').select('*').eq('willing_to_donate_blood', true);
      setRows((data||[]).filter(r => r.show_blood_group && r.blood_group));
    })();
  }, []);

  const filtered = rows.filter(r => (!blood || r.blood_group===blood) && (!batch || String(r.ssc_batch)===batch));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Blood Donor Directory</h1>
      <p className="text-slate-600 mb-6">Community-provided donor information. Availability must be confirmed directly. Mobile numbers are private unless explicitly shared.</p>
      <div className="flex gap-3 mb-6">
        <select value={blood} onChange={e=>setBlood(e.target.value)} className="border border-slate-300 rounded-md px-3 py-2">
          <option value="">All Blood Groups</option>
          {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(b=><option key={b} value={b}>{b}</option>)}
        </select>
        <select value={batch} onChange={e=>setBatch(e.target.value)} className="border border-slate-300 rounded-md px-3 py-2">
          <option value="">All Batches</option>
          {years.map(y=><option key={y} value={y}>{y}</option>)}
        </select>
      </div>
      {filtered.length === 0 ? <p className="text-slate-600">No donors listed yet.</p> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(r => (
            <div key={r.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
              <div className="font-semibold text-blue-900">{r.full_name}</div>
              <div className="text-sm text-slate-600 mt-1">Batch {r.ssc_batch} · {r.educational_group}</div>
              <div className="mt-2 inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">{r.blood_group}</div>
              {r.show_mobile_number && r.mobile_number && (
                <div className="text-sm text-slate-600 mt-2">Contact: {r.mobile_number}</div>
              )}
              {!r.show_mobile_number && <div className="text-xs text-slate-400 mt-2">Mobile number private</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
