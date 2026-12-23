import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminAlumni() {
  const [rows, setRows] = useState([]);
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const load = async () => {
    const { data } = await supabase.from('alumni_profiles').select('*').order('created_at', { ascending: false });
    setRows(data || []);
  };
  useEffect(() => { load(); }, []);
  const remove = async (id) => {
    if (!confirm('Delete this profile?')) return;
    await supabase.from('alumni_profiles').delete().eq('id', id);
    load();
  };
  const edit = (r) => { setEditing(r.id); setForm({ ...r }); };
  const save = async () => {
    await supabase.from('alumni_profiles').update({
      full_name: form.full_name,
      ssc_batch: Number(form.ssc_batch),
      educational_group: form.educational_group,
      blood_group: form.blood_group || null,
      mobile_number: form.mobile_number || null,
      email: form.email || null,
      profession: form.profession || null,
      current_address: form.current_address || null,
      permanent_address: form.permanent_address || null,
      show_blood_group: form.show_blood_group,
      show_mobile_number: form.show_mobile_number,
      show_profile_photo: form.show_profile_photo,
      willing_to_donate_blood: form.willing_to_donate_blood,
    }).eq('id', editing);
    setEditing(null);
    load();
  };
  const filtered = rows.filter(r => !q || r.full_name.toLowerCase().includes(q.toLowerCase()));
  if (editing) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-slate-800 mb-4">Edit Profile</h1>
        <div className="bg-white rounded-xl p-6 shadow-sm space-y-3 max-w-2xl">
          <input value={form.full_name || ''} onChange={e=>setForm({...form,full_name:e.target.value})} placeholder="Full Name" className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input value={form.ssc_batch || ''} onChange={e=>setForm({...form,ssc_batch:e.target.value})} placeholder="Batch" className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input value={form.educational_group || ''} onChange={e=>setForm({...form,educational_group:e.target.value})} placeholder="Group" className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input value={form.blood_group || ''} onChange={e=>setForm({...form,blood_group:e.target.value})} placeholder="Blood Group" className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input value={form.mobile_number || ''} onChange={e=>setForm({...form,mobile_number:e.target.value})} placeholder="Mobile" className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input value={form.email || ''} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email" className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input value={form.profession || ''} onChange={e=>setForm({...form,profession:e.target.value})} placeholder="Profession" className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input value={form.current_address || ''} onChange={e=>setForm({...form,current_address:e.target.value})} placeholder="Current Address" className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input value={form.permanent_address || ''} onChange={e=>setForm({...form,permanent_address:e.target.value})} placeholder="Permanent Address" className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <div className="flex gap-3">
            <button onClick={save} className="px-4 py-2 bg-blue-900 text-white rounded-md">Save</button>
            <button onClick={() => setEditing(null)} className="px-4 py-2 border rounded-md">Cancel</button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Student Management</h1>
      <input placeholder="Search name" value={q} onChange={e=>setQ(e.target.value)} className="border border-slate-300 rounded-md px-3 py-2 mb-4" />
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100"><tr><th className="p-2 text-left">Name</th><th className="p-2 text-left">Batch</th><th className="p-2 text-left">Group</th><th className="p-2 text-left">Actions</th></tr></thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} className="border-t border-slate-200">
                <td className="p-2">{r.full_name}</td>
                <td className="p-2">{r.ssc_batch}</td>
                <td className="p-2">{r.educational_group}</td>
                <td className="p-2">
                  <button onClick={() => edit(r)} className="text-blue-700 hover:underline mr-3">Edit</button>
                  <button onClick={() => remove(r.id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-slate-600">Total: {filtered.length}</div>
    </div>
  );
}
