import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const groups = ['Science', 'Humanities', 'Business Studies', 'Other / Not Specified'];
const bloodGroups = ['A+','A-','B+','B-','O+','O-','AB+','AB-','Prefer not to say'];

export default function Register() {
  const navigate = useNavigate();
  const years = [];
  const current = new Date().getFullYear();
  for (let y = 1973; y <= current + 3; y++) years.push(y);

  const [form, setForm] = useState({
    full_name: '',
    ssc_batch: current,
    educational_group: 'Science',
    blood_group: '',
    mobile_number: '',
    show_blood_group: false,
    show_mobile_number: false,
    show_profile_photo: true,
    willing_to_donate_blood: false,
  });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const onPhoto = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) { setError('Please select an image file.'); return; }
    if (f.size > 2 * 1024 * 1024) { setError('Image must be under 2MB.'); return; }
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
    setError('');
  };

  const removePhoto = () => { setPhoto(null); setPreview(''); };

  const uploadPhoto = async () => {
    if (!photo) return null;
    const ext = photo.name.split('.').pop();
    const path = `profiles/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error: upErr } = await supabase.storage.from('profile-photos').upload(path, photo);
    if (upErr) throw upErr;
    const { data } = supabase.storage.from('profile-photos').getPublicUrl(path);
    return data.publicUrl;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!form.full_name.trim()) { setError('Full name is required.'); return; }
    setSubmitting(true);
    try {
      let photoUrl = null;
      try { photoUrl = await uploadPhoto(); } catch (err) { /* storage may not exist; continue without photo */ photoUrl = null; }
      const payload = {
        full_name: form.full_name.trim(),
        ssc_batch: Number(form.ssc_batch),
        educational_group: form.educational_group,
        blood_group: form.blood_group || null,
        profile_photo_url: photoUrl,
        mobile_number: form.mobile_number || null,
        show_blood_group: form.show_blood_group,
        show_mobile_number: form.show_mobile_number,
        show_profile_photo: form.show_profile_photo,
        willing_to_donate_blood: form.willing_to_donate_blood,
        account_owner_id: null,
      };
      const { data, error: insErr } = await supabase.from('alumni_profiles').insert(payload).select().single();
      if (insErr) throw insErr;
      setSuccess('Registration successful! Your profile is now live in the directory.');
      setTimeout(() => navigate(`/alumni/${slugify(data.full_name)}-${data.id.slice(0,6)}`), 1200);
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Register as Alumni</h1>
      <p className="text-slate-600 mb-8">Join the Aramkathi Alumni Hub. Quick and simple — no roll numbers required.</p>
      <form onSubmit={onSubmit} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name *</label>
          <input name="full_name" value={form.full_name} onChange={onChange} required className="w-full border border-slate-300 rounded-md px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">SSC Passing Year / Batch *</label>
          <select name="ssc_batch" value={form.ssc_batch} onChange={onChange} className="w-full border border-slate-300 rounded-md px-3 py-2">
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Educational Group *</label>
          <select name="educational_group" value={form.educational_group} onChange={onChange} className="w-full border border-slate-300 rounded-md px-3 py-2">
            {groups.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Blood Group (optional)</label>
          <select name="blood_group" value={form.blood_group} onChange={onChange} className="w-full border border-slate-300 rounded-md px-3 py-2">
            <option value="">Not specified</option>
            {bloodGroups.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Profile Photo (optional)</label>
          <input type="file" accept="image/*" onChange={onPhoto} className="w-full text-sm" />
          {preview && (
            <div className="mt-2 flex items-center gap-3">
              <img src={preview} alt="preview" className="w-16 h-16 rounded-full object-cover" />
              <button type="button" onClick={removePhoto} className="text-sm text-red-600 hover:underline">Remove</button>
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Mobile Number (optional)</label>
          <input name="mobile_number" value={form.mobile_number} onChange={onChange} className="w-full border border-slate-300 rounded-md px-3 py-2" />
        </div>
        <div className="space-y-2 border-t border-slate-200 pt-4">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="show_profile_photo" checked={form.show_profile_photo} onChange={onChange} /> Show my profile photo publicly</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="show_blood_group" checked={form.show_blood_group} onChange={onChange} /> Allow my blood group to appear in donor directory</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="show_mobile_number" checked={form.show_mobile_number} onChange={onChange} /> Allow other alumni to contact me (mobile stays private unless checked)</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="willing_to_donate_blood" checked={form.willing_to_donate_blood} onChange={onChange} /> I am willing to donate blood</label>
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        {success && <div className="text-green-600 text-sm">{success}</div>}
        <button disabled={submitting} className="w-full py-3 bg-blue-900 text-white rounded-md font-semibold hover:bg-blue-800 disabled:opacity-60">
          {submitting ? 'Registering...' : 'Register'}
        </button>
      </form>
      <p className="text-xs text-slate-500 mt-4">New profiles are community-submitted and not officially school-verified. Please keep information accurate.</p>
    </div>
  );
}

function slugify(s) {
  return (s || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
