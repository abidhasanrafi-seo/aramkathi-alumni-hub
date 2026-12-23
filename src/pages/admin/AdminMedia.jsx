import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminMedia() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [destination, setDestination] = useState('general');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const load = async () => {
    const { data } = await supabase.storage.from('media').list('', { limit: 200 });
    setFiles(data || []);
  };
  useEffect(() => { load(); }, []);
  const upload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setUploading(true);
    const path = `${Date.now()}-${f.name}`;
    const { error } = await supabase.storage.from('media').upload(path, f);
    if (error) { alert(error.message); setUploading(false); return; }
    const { data } = supabase.storage.from('media').getPublicUrl(path);
    // If destination is Memories, auto-publish
    if (destination === 'memories') {
      await supabase.from('gallery_images').insert({ url: data.publicUrl, title: title || f.name, caption: caption || null, published: true });
    }
    setTitle(''); setCaption('');
    await load();
    setUploading(false);
    alert(destination === 'memories' ? 'Uploaded and published to Memories.' : 'Uploaded to Media Library.');
  };
  const publishToMemories = async (name) => {
    const { data } = supabase.storage.from('media').getPublicUrl(name);
    await supabase.from('gallery_images').insert({ url: data.publicUrl, title: name, published: true });
    alert('Published to Memories.');
  };
  const remove = async (name) => {
    if (!confirm('Delete this image?')) return;
    await supabase.storage.from('media').remove([name]);
    await load();
  };
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Media Library</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6 max-w-2xl">
        <h2 className="font-semibold mb-3">Upload Image</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Destination</label>
            <select value={destination} onChange={e=>setDestination(e.target.value)} className="w-full border border-slate-300 rounded-md px-3 py-2">
              <option value="general">General Media</option>
              <option value="memories">Memories (auto-publish)</option>
              <option value="blog">Blog</option>
              <option value="school-history">School History</option>
            </select>
          </div>
          <input placeholder="Title (optional)" value={title} onChange={e=>setTitle(e.target.value)} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input placeholder="Caption (optional)" value={caption} onChange={e=>setCaption(e.target.value)} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <label className="inline-block px-4 py-2 bg-blue-900 text-white rounded-md cursor-pointer">
            {uploading ? 'Uploading...' : 'Upload Image'}
            <input type="file" accept="image/*" onChange={upload} className="hidden" disabled={uploading} />
          </label>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {files.map(f => {
          const { data } = supabase.storage.from('media').getPublicUrl(f.name);
          return (
            <div key={f.name} className="bg-white rounded-xl p-2 shadow-sm">
              <img src={data.publicUrl} alt={f.name} className="w-full h-32 object-cover rounded" />
              <div className="text-xs text-slate-500 truncate mt-1">{f.name}</div>
              <div className="flex gap-2 mt-1 flex-wrap">
                <button onClick={() => publishToMemories(f.name)} className="text-blue-700 text-xs hover:underline">Publish to Memories</button>
                <button onClick={() => remove(f.name)} className="text-red-600 text-xs hover:underline">Delete</button>
              </div>
            </div>
          );
        })}
      </div>
      {files.length === 0 && <p className="text-slate-500 mt-4">No media uploaded yet.</p>}
    </div>
  );
}
