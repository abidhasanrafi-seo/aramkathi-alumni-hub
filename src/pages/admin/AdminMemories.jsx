import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminMemories() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: '', caption: '', category: '', event_date: '', url: '' });
  const [editing, setEditing] = useState(null);
  const [uploading, setUploading] = useState(false);
  const load = async () => {
    const { data } = await supabase.from('gallery_images').select('*').order('created_at', { ascending: false });
    setItems(data || []);
  };
  useEffect(() => { load(); }, []);
  const upload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setUploading(true);
    const path = `memories/${Date.now()}-${f.name}`;
    const { error } = await supabase.storage.from('media').upload(path, f);
    if (error) { alert(error.message); setUploading(false); return; }
    const { data } = supabase.storage.from('media').getPublicUrl(path);
    setForm(prev => ({ ...prev, url: data.publicUrl }));
    setUploading(false);
  };
  const save = async () => {
    if (!form.url) { alert('Please upload an image first.'); return; }
    const payload = { url: form.url, title: form.title, caption: form.caption, category: form.category, event_date: form.event_date || null, published: true };
    if (editing) {
      await supabase.from('gallery_images').update(payload).eq('id', editing);
    } else {
      await supabase.from('gallery_images').insert(payload);
    }
    setForm({ title: '', caption: '', category: '', event_date: '', url: '' });
    setEditing(null);
    load();
  };
  const edit = (m) => { setEditing(m.id); setForm({ title: m.title || '', caption: m.caption || '', category: m.category || '', event_date: m.event_date || '', url: m.url }); };
  const remove = async (id) => {
    if (!confirm('Delete this memory?')) return;
    await supabase.from('gallery_images').delete().eq('id', id);
    load();
  };
  const togglePublish = async (m) => {
    await supabase.from('gallery_images').update({ published: !m.published }).eq('id', m.id);
    load();
  };
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Memories Management</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6 max-w-3xl">
        <h2 className="font-semibold mb-3">{editing ? 'Edit Memory' : 'Add New Memory'}</h2>
        <div className="space-y-3">
          <label className="inline-block px-4 py-2 bg-blue-900 text-white rounded-md cursor-pointer">
            {uploading ? 'Uploading...' : 'Upload Image'}
            <input type="file" accept="image/*" onChange={upload} className="hidden" disabled={uploading} />
          </label>
          {form.url && <img src={form.url} alt="preview" className="w-32 h-32 object-cover rounded mt-2" />}
          <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <textarea placeholder="Caption / Description" value={form.caption} onChange={e=>setForm({...form,caption:e.target.value})} rows={3} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input placeholder="Category / Album" value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input type="date" value={form.event_date} onChange={e=>setForm({...form,event_date:e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <div className="flex gap-3">
            <button onClick={save} className="px-4 py-2 bg-blue-900 text-white rounded-md">Save & Publish</button>
            <button onClick={() => { setEditing(null); setForm({ title: '', caption: '', category: '', event_date: '', url: '' }); }} className="px-4 py-2 border rounded-md">Cancel</button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map(m => (
          <div key={m.id} className="bg-white rounded-xl p-2 shadow-sm">
            <img src={m.url} alt={m.title || 'Memory'} className="w-full h-32 object-cover rounded" />
            <div className="text-sm font-medium mt-1 truncate">{m.title || 'Untitled'}</div>
            <div className="text-xs text-slate-400">{m.published ? 'Published' : 'Draft'}</div>
            <div className="flex gap-2 mt-1">
              <button onClick={() => edit(m)} className="text-blue-700 text-xs hover:underline">Edit</button>
              <button onClick={() => togglePublish(m)} className="text-slate-600 text-xs hover:underline">{m.published ? 'Unpublish' : 'Publish'}</button>
              <button onClick={() => remove(m.id)} className="text-red-600 text-xs hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && <p className="text-slate-500 mt-4">No memories yet.</p>}
    </div>
  );
}
