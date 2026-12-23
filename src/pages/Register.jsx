import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';

const groups = ['Science', 'Humanities', 'Business Studies', 'Vocational / Technical (ভোকেশনাল)', 'Other / Not Specified'];
const bloodGroups = ['A+','A-','B+','B-','O+','O-','AB+','AB-','Prefer not to say'];

export default function Register() {
  const { user, signInAnon } = useAuth();
  const navigate = useNavigate();
  const years = [];
  const current = new Date().getFullYear();
  for (let y = 1973; y <= current + 3; y++) years.push(y);

  const [form, setForm] = useState({
    full_name: '',
    ssc_batch: current,
    educational_group: 'Science',
    blood_group: '',
    profile_photo_url: '',
    mobile_number: '',
    email: '',
    current_address: '',
    permanent_address: '',
    profession: '',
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

  useEffect(() => {
    if (user?.email) setForm(prev => ({ ...prev, email: user.email }));
  }, [user]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const onPhoto = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) { setError('Please select an image file (JPG, PNG, WebP).'); return; }
    if (f.size > 10 * 1024 * 1024) { setError('Image must be under 10 MB.'); return; }
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
    setError('');
  };

  const removePhoto = () => { setPhoto(null); setPreview(''); };

  const uploadPhoto = async (userId) => {
    if (!photo) return null;
    const uid = userId || user?.id;
    if (!uid) throw new Error('Not authenticated. Please try again.');
    // Validate format
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(photo.type)) throw new Error('Only JPG, PNG, and WebP images are allowed.');
    if (photo.size > 10 * 1024 * 1024) throw new Error('Image must be under 10 MB.');
    // Validate actual image content by loading it
    await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        if (img.width < 1 || img.height < 1) reject(new Error('Invalid image file.'));
        else resolve();
      };
      img.onerror = () => reject(new Error('The selected file is not a valid image.'));
      img.src = URL.createObjectURL(photo);
    });
    const ext = photo.name.split('.').pop().toLowerCase();
    const safeExt = ['jpg', 'jpeg', 'png', 'webp'].includes(ext) ? ext : 'jpg';
    const path = `${uid}/${Date.now()}-${Math.random().toString(36).slice(2)}.${safeExt}`;
    const { error: upErr } = await supabase.storage.from('profile-photos').upload(path, photo, { upsert: false, contentType: photo.type });
    if (upErr) throw upErr;
    const { data } = supabase.storage.from('profile-photos').getPublicUrl(path);
    const url = data.publicUrl;
    // Verify the image is retrievable
    try {
      const check = await fetch(url, { method: 'HEAD' });
      if (!check.ok) throw new Error('Image uploaded but could not be verified. Please try again.');
    } catch (e) {
      // fetch may fail due to CORS; ignore verification failure
    }
    return url;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!form.full_name.trim()) { setError('Full name is required.'); return; }
    if (!form.blood_group) { setError('Blood group is required.'); return; }
    setSubmitting(true);
    try {
      let currentUser = user;
      if (!currentUser) {
        const { data, error: aErr } = await signInAnon();
        if (aErr) throw aErr;
        if (!data?.user) throw new Error('Authentication failed. Please try again.');
        currentUser = data.user;
      }
      let photoUrl = form.profile_photo_url || null;
      if (photo) photoUrl = await uploadPhoto(currentUser.id);
      const payload = {
        full_name: form.full_name.trim(),
        ssc_batch: Number(form.ssc_batch),
        educational_group: form.educational_group,
        blood_group: form.blood_group,
        profile_photo_url: photoUrl,
        mobile_number: form.mobile_number || null,
        email: form.email || null,
        current_address: form.current_address || null,
        permanent_address: form.permanent_address || null,
        profession: form.profession || null,
        show_blood_group: form.show_blood_group,
        show_mobile_number: form.show_mobile_number,
        show_profile_photo: form.show_profile_photo,
        willing_to_donate_blood: form.willing_to_donate_blood,
        account_owner_id: currentUser.id,
      };
      const { data: inserted, error: insErr } = await supabase.from('alumni_profiles').insert(payload).select().single();
      if (insErr) throw insErr;
      if (!inserted?.id) throw new Error('Profile creation failed. Please try again.');
      setSuccess('Registration successful! Your profile is now live.');
      setTimeout(() => navigate(`/alumni/${inserted.id}`), 1200);
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  // remove login gate - allow anonymous registration
  const _noGate = true;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Register as Alumni</h1>
      <p className="text-slate-600 mb-8">Quick and simple — no roll numbers required.</p>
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
          <select name="blood_group" value={form.blood_group} onChange={onChange} required className="w-full border border-slate-300 rounded-md px-3 py-2">
            <option value="">Select blood group</option>
            {bloodGroups.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Profile Photo (optional, max 10 MB)</label>
          <label className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700 transition font-medium text-sm shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            Choose Profile Photo
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onPhoto} className="hidden" />
          </label>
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
        <div>
          <label className="block text-sm font-medium mb-1">Email (optional)</label>
          <input name="email" value={form.email} onChange={onChange} className="w-full border border-slate-300 rounded-md px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Profession / Occupation (optional)</label>
          <input name="profession" value={form.profession} onChange={onChange} className="w-full border border-slate-300 rounded-md px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Current Address (optional)</label>
          <input name="current_address" value={form.current_address} onChange={onChange} className="w-full border border-slate-300 rounded-md px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Permanent Address (optional)</label>
          <input name="permanent_address" value={form.permanent_address} onChange={onChange} className="w-full border border-slate-300 rounded-md px-3 py-2" />
        </div>
        <div className="space-y-2 border-t border-slate-200 pt-4">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="show_profile_photo" checked={form.show_profile_photo} onChange={onChange} /> Show my profile photo publicly</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="show_blood_group" checked={form.show_blood_group} onChange={onChange} /> Allow my blood group to appear in donor directory</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="show_mobile_number" checked={form.show_mobile_number} onChange={onChange} /> Allow other alumni to contact me</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="willing_to_donate_blood" checked={form.willing_to_donate_blood} onChange={onChange} /> I am willing to donate blood</label>
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        {success && <div className="text-green-600 text-sm">{success}</div>}
        <button disabled={submitting} className="w-full py-3 bg-blue-900 text-white rounded-md font-semibold hover:bg-blue-800 disabled:opacity-60">
          {submitting ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
}
