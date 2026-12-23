import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { displayUrl } from '../lib/image';

export default function Profile() {
  const { slug } = useParams();
  const id = slug;
  const { user } = useAuth();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => { load(); }, [id]);

  const load = async () => {
    setLoading(true);
    const { data } = await supabase.from('alumni_profiles').select('*').eq('id', id).single();
    setP(data);
    setForm(data || {});
    setPreview(data?.profile_photo_url || '');
    setImgError(false);
    setLoading(false);
  };

  const isOwner = user && p && p.account_owner_id === user.id;

  const uploadPhoto = async () => {
    if (!photo || !user) return p?.profile_photo_url || null;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(photo.type)) throw new Error('Only JPG, PNG, and WebP images are allowed.');
    if (photo.size > 10 * 1024 * 1024) throw new Error('Image must be under 10 MB.');
    await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { if (img.width < 1 || img.height < 1) reject(new Error('Invalid image file.')); else resolve(); };
      img.onerror = () => reject(new Error('The selected file is not a valid image.'));
      img.src = URL.createObjectURL(photo);
    });
    const ext = photo.name.split('.').pop().toLowerCase();
    const safeExt = ['jpg', 'jpeg', 'png', 'webp'].includes(ext) ? ext : 'jpg';
    const path = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2)}.${safeExt}`;
    const { error: upErr } = await supabase.storage.from('profile-photos').upload(path, photo, { upsert: false, contentType: photo.type });
    if (upErr) throw upErr;
    const { data } = supabase.storage.from('profile-photos').getPublicUrl(path);
    const url = data.publicUrl;
    const check = await fetch(url, { method: 'HEAD' });
    if (!check.ok) throw new Error('Image uploaded but could not be verified. Please try again.');
    return url;
  };

  const save = async () => {
    let photoUrl = form.profile_photo_url || p?.profile_photo_url || null;
    if (photo) {
      try { photoUrl = await uploadPhoto(user?.id); } catch (e) { alert(e.message); return; }
    }
    const { error } = await supabase.from('alumni_profiles').update({
      full_name: form.full_name,
      ssc_batch: Number(form.ssc_batch),
      educational_group: form.educational_group,
      blood_group: form.blood_group || null,
      mobile_number: form.mobile_number || null,
      email: form.email || null,
      profession: form.profession || null,
      current_address: form.current_address || null,
      permanent_address: form.permanent_address || null,
      profile_photo_url: photoUrl,
      show_blood_group: form.show_blood_group,
      show_mobile_number: form.show_mobile_number,
      show_profile_photo: form.show_profile_photo,
      willing_to_donate_blood: form.willing_to_donate_blood,
    }).eq('id', id);
    if (!error) { setEditing(false); load(); }
    else alert(error.message);
  };

  const requestDelete = async () => {
    if (!confirm('Request deletion of this profile?')) return;
    await supabase.from('profile_reports').insert({ profile_id: id, reason: 'Deletion request' });
    alert('Deletion request submitted.');
  };

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-16">Loading...</div>;
  if (!p) return <div className="max-w-3xl mx-auto px-4 py-16">Profile not found.</div>;

  const phone = p.mobile_number;
  const wa = phone ? `https://wa.me/${phone.replace(/[^0-9]/g, '')}` : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
        <div className="flex items-center gap-6 mb-6">
          {p.profile_photo_url && p.show_profile_photo && !imgError ? <img src={displayUrl(p.profile_photo_url)} alt={p.full_name} className="w-24 h-24 rounded-full object-cover" onError={() => setImgError(true)} /> : <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 text-3xl font-bold">{p.full_name.charAt(0)}</div>}
          <div>
            <h1 className="text-3xl font-bold text-blue-900">{p.full_name}</h1>
            <div className="text-slate-600">Batch {p.ssc_batch} · {p.educational_group}</div>
          </div>
        </div>
        {!editing ? (
          <div className="space-y-3 text-slate-700">
            {p.profession && <div><strong>Profession:</strong> {p.profession}</div>}
            {p.email && <div><strong>Email:</strong> <a href={`mailto:${p.email}`} className="text-blue-700 hover:underline">{p.email}</a></div>}
            {p.blood_group && <div><strong>Blood Group:</strong> {p.blood_group}</div>}
            {p.willing_to_donate_blood && <div><strong>Blood Donor:</strong> Willing</div>}
            {phone && (
              <div><strong>Contact:</strong> <a href={`tel:${phone}`} className="text-blue-700 hover:underline">{phone}</a>
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="ml-3 text-green-600 hover:underline">WhatsApp</a>}
              </div>
            )}
            {p.current_address && <div><strong>Current Address:</strong> {p.current_address}</div>}
            {p.permanent_address && <div><strong>Permanent Address:</strong> {p.permanent_address}</div>}
            <div className="flex gap-3 mt-6">
              {isOwner && <button onClick={() => setEditing(true)} className="px-4 py-2 bg-blue-900 text-white rounded-md">Edit Profile</button>}
              <button onClick={requestDelete} className="px-4 py-2 border border-red-300 text-red-600 rounded-md">Request Deletion</button>
            </div>
            {!isOwner && user && <p className="text-xs text-slate-400 mt-2">You can only edit your own profile.</p>}
          </div>
        ) : (
          <div className="space-y-4">
            <input value={form.full_name || ''} onChange={e=>setForm({...form, full_name: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Full Name" />
            <div>
              <label className="block text-sm font-medium mb-1">Profile Photo (optional, max 10 MB)</label>
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition font-medium text-sm">
                Choose Photo
                <input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.target.files?.[0];if(f){if(f.size>10*1024*1024){alert('Image must be under 10 MB.');return;}setPhoto(f);setPreview(URL.createObjectURL(f));}}} className="hidden" />
              </label>
              {preview && <img src={preview} alt="preview" className="mt-2 w-16 h-16 rounded-full object-cover" />}
            </div>
            <input value={form.ssc_batch || ''} onChange={e=>setForm({...form, ssc_batch: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Batch Year" />
            <select value={form.educational_group || ''} onChange={e=>setForm({...form, educational_group: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2">
              {['Science','Humanities','Business Studies','Vocational / Technical (ভোকেশনাল)','Other / Not Specified'].map(g=><option key={g} value={g}>{g}</option>)}
            </select>
            <input value={form.blood_group || ''} onChange={e=>setForm({...form, blood_group: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Blood Group" />
            <input value={form.mobile_number || ''} onChange={e=>setForm({...form, mobile_number: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Mobile Number" />
            <input value={form.email || ''} onChange={e=>setForm({...form, email: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Email" />
            <input value={form.profession || ''} onChange={e=>setForm({...form, profession: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Profession" />
            <input value={form.current_address || ''} onChange={e=>setForm({...form, current_address: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Current Address" />
            <input value={form.permanent_address || ''} onChange={e=>setForm({...form, permanent_address: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" placeholder="Permanent Address" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.show_blood_group} onChange={e=>setForm({...form, show_blood_group: e.target.checked})} /> Show blood group</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.show_mobile_number} onChange={e=>setForm({...form, show_mobile_number: e.target.checked})} /> Show mobile</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!form.show_profile_photo} onChange={e=>setForm({...form, show_profile_photo: e.target.checked})} /> Show photo</label>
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
