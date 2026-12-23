import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ alumni: 0, posts: 0, media: 0 });
  useEffect(() => {
    (async () => {
      const { count: alumni } = await supabase.from('alumni_profiles').select('*', { count: 'exact', head: true });
      const { count: posts } = await supabase.from('blog_posts').select('*', { count: 'exact', head: true });
      const { count: memories } = await supabase.from('gallery_images').select('*', { count: 'exact', head: true });
      setStats({ alumni: alumni || 0, posts: posts || 0, memories: memories || 0 });
    })();
  }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Dashboard</h1>
      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm"><div className="text-3xl font-bold text-blue-900">{stats.alumni}</div><div className="text-slate-600">Alumni</div></div>
        <div className="bg-white rounded-xl p-6 shadow-sm"><div className="text-3xl font-bold text-blue-900">{stats.posts}</div><div className="text-slate-600">Blog Posts</div></div>
        <div className="bg-white rounded-xl p-6 shadow-sm"><div className="text-3xl font-bold text-blue-900">{stats.memories}</div><div className="text-slate-600">Memories</div></div>
        <div className="bg-white rounded-xl p-6 shadow-sm"><div className="text-3xl font-bold text-blue-900">-</div><div className="text-slate-600">Media</div></div>
      </div>
      <p className="text-slate-500 mt-6 text-sm">Use the sidebar to manage alumni, media, blog posts, and site settings.</p>
    </div>
  );
}
