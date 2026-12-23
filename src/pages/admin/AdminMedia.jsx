import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminMedia() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const load = async () => {
    const { data } = await supabase.storage.from('media').list('', { limit: 100 });
    setFiles(data || []);
  };
  useEffect(() => { load(); }, []);
  const upload = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setUploading(true);
    const path = `${Date.now()}-${f.name}`;
    await supabase.storage.from('media').upload(path, f);
    await load();
    setUploading(false);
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
      <label className="inline-block mb-4 px-4 py-2 bg-blue-900 text-white rounded-md cursor-pointer">
        {uploading ? 'Uploading...' : 'Upload Image'}
        <input type="file" accept="image/*" onChange={upload} className="hidden" disabled={uploading} />
      </label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {files.map(f => {
          const { data } = supabase.storage.from('media').getPublicUrl(f.name);
          return (
            <div key={f.name} className="bg-white rounded-xl p-2 shadow-sm">
              <img src={data.publicUrl} alt={f.name} className="w-full h-32 object-cover rounded" />
              <div className="text-xs text-slate-500 truncate mt-1">{f.name}</div>
              <div className="flex gap-2 mt-1">
                <button onClick={() => publishToMemories(f.name)} className="text-blue-700 text-xs hover:underline">Publish to Memories</button>
                <button onClick={() => remove(f.name)} className="text-red-600 text-xs hover:underline">Delete</button>
              </div>
            </div>
          );
        })}
      </div>
      {files.length === 0 && <p className="text-slate-500">No media uploaded yet.</p>}
    </div>
  );
}
