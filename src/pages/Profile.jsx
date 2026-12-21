import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Profile() {
  const { slug } = useParams();
  const id = slug; // we use id directly
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => { load(); }, [id]);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from('alumni_profiles').select('*').eq('id', id).single();
    setP(data);
    setForm(data || {});
    setLoading(false);
  };

  const save = async () => {
    const { error } = await supabase.from('alumni_profiles').update({
      full_name: form.full_name,
      ssc_batch: Number(form.ssc_batch),
      educational_group: form.educational_group,
      blood_group: form.blood_group || null,
      mobile_number: form.mobile_number || null,
      show_blood_group: form.show_blood_group,
      show_mobile_number: form.show_mobile_number,
      willing_to_donate_blood: form.willing_to_donate_blood,
    }).eq('id', id);
    if (!error) { setEditing(false); load(); }
  };

  const requestDelete = async () => {
    if (!confirm('Request deletion of this profile?')) return;
    await supabase.from('profile_reports').insert({ profile_id: id, reason: 'Deletion request' });
    alert('Deletion request submitted.');
  };

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-16">Loading...</div>;
  if (!p) return <div className="max-w-3xl mx-auto px-4 py-16">Profile not found.</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
        <div className="flex items-center gap-6 mb-6">
          {p.profile_photo_url && p.show_profile_photo ? <img src={p.profile_photo_url} alt={p.full_name} className="w-24 h-24 rounded-full object-cover" /> : <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 text-3xl font-bold">{p.full_name.charAt(0)}</div>}
          <div>
            <h1 className="text-3xl font-bold text-blue-900">{p.full_name}</h1>
            <div className="text-slate-600">Batch {p.ssc_batch} · {p.educational_group}</div>
          </div>
        </div>
        {!editing ? (
          <div className="space-y-3 text-slate-700">
            {p.show_blood_group && p.blood_group && <div><strong>Blood Group:</strong> {p.blood_group}</div>}
            {p.willing_to_donate_blood && <div><strong>Blood Donor:</strong> Willing</div>}
            {p.show_mobile_number && p.mobile_number && <div><strong>Contact:</strong> {p.mobile_number}</div>}
            <div className="flex gap-3 mt-6">
              <button onClick={() => setEditing(true)} className="px-4 py-2 bg-blue-900 text-white rounded-md">Edit Profile</button>
              <button onClick={requestDelete} className="px-4 py-2 border border-red-300 text-red-600 rounded-md">Request Deletion</button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <input value={form.full_name || ''} onChange={e=>setForm({...form, full_name: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Full Name" />
            <input value={form.ssc_batch || ''} onChange={e=>setForm({...form, ssc_batch: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Batch Year" />
            <select value={form.educational_group || ''} onChange={e=>setForm({...form, educational_group: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2">
              {['Science','Humanities','Business Studies','Other / Not Specified'].map(g=><option key={g} value={g}>{g}</option>)}
            </select>
            <input value={form.blood_group || ''} onChange={e=>setForm({...form, blood_group: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Blood Group" />
            <input value={form.mobile_number || ''} onChange={e=>setForm({...form, mobile_number: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Mobile Number" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.show_blood_group} onChange={e=>setForm({...form, show_blood_group: e.target.checked})} /> Show blood group</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.show_mobile_number} onChange={e=>setForm({...form, show_mobile_number: e.target.checked})} /> Show mobile</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.willing_to_donate_blood} onChange={e=>setForm({...form, willing_to_donate_blood: e.target.checked})} /> Willing to donate blood</label>
            <div className="flex gap-3">
              <button onClick={save} className="px-4 py-2 bg-blue-900 text-white rounded-md">Save</button>
              <button onClick={()=>setEditing(false)} className="px-4 py-2 border rounded-md">Cancel</button>
            </div>
          </div>
        )}
      </div>
      <div className="mt-6"><Link to="/directory" className="text-blue-700 hover:underline">← Back to Directory</Link></div>
    </div>
  );
}
