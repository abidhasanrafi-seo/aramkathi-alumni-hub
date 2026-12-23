import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminBlog() {
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', slug: '', content: '', excerpt: '', seo_title: '', meta_description: '', published: false });
  const load = async () => {
    const { data } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
    setPosts(data || []);
  };
  useEffect(() => { load(); }, []);
  const save = async () => {
    const payload = { ...form, slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') };
    if (editing && editing !== 'new') {
      await supabase.from('blog_posts').update(payload).eq('id', editing);
    } else {
      await supabase.from('blog_posts').insert(payload);
    }
    setEditing(null);
    setForm({ title: '', slug: '', content: '', excerpt: '', seo_title: '', meta_description: '', published: false });
    load();
  };
  const remove = async (id) => {
    if (!confirm('Delete this post?')) return;
    await supabase.from('blog_posts').delete().eq('id', id);
    load();
  };
  const edit = (p) => { setEditing(p.id); setForm({ title: p.title, slug: p.slug || '', content: p.content || '', excerpt: p.excerpt || '', seo_title: p.seo_title || '', meta_description: p.meta_description || '', published: p.published }); };

  if (editing) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-slate-800 mb-4">{editing === 'new' ? 'New Post' : 'Edit Post'}</h1>
        <div className="bg-white rounded-xl p-6 shadow-sm space-y-4 max-w-3xl">
          <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input placeholder="Slug (optional)" value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <textarea placeholder="Content" value={form.content} onChange={e=>setForm({...form,content:e.target.value})} rows={8} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input placeholder="Excerpt" value={form.excerpt} onChange={e=>setForm({...form,excerpt:e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <input placeholder="SEO Title" value={form.seo_title} onChange={e=>setForm({...form,seo_title:e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <textarea placeholder="Meta Description" value={form.meta_description} onChange={e=>setForm({...form,meta_description:e.target.value})} rows={2} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.published} onChange={e=>setForm({...form,published:e.target.checked})} /> Published</label>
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
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-slate-800">Blog Posts</h1>
        <button onClick={() => setEditing('new')} className="px-4 py-2 bg-blue-900 text-white rounded-md">New Post</button>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100"><tr><th className="p-2 text-left">Title</th><th className="p-2 text-left">Status</th><th className="p-2 text-left">Actions</th></tr></thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id} className="border-t border-slate-200">
                <td className="p-2">{p.title}</td>
                <td className="p-2">{p.published ? 'Published' : 'Draft'}</td>
                <td className="p-2">
                  <button onClick={() => edit(p)} className="text-blue-700 hover:underline mr-3">Edit</button>
                  <button onClick={() => remove(p.id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {posts.length === 0 && <p className="text-slate-500 mt-4">No posts yet.</p>}
    </div>
  );
}
