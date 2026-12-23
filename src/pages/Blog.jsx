import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { displayUrl } from '../lib/image';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('blog_posts').select('*').eq('published', true).order('published_at', { ascending: false });
      setPosts(data || []);
    })();
  }, []);
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">Blog</h1>
      {posts.length === 0 ? <p className="text-slate-600">No blog posts yet.</p> : (
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map(p => (
            <div key={p.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
              {p.featured_image && <img src={displayUrl(p.featured_image)} alt={p.title} className="w-full h-48 object-cover" />}
              <div className="p-5">
                <h2 className="text-xl font-semibold text-blue-900 mb-2">{p.title}</h2>
                {p.excerpt && <p className="text-slate-600 text-sm mb-3">{p.excerpt}</p>}
                <div className="text-xs text-slate-400 mb-3">{p.published_at ? new Date(p.published_at).toLocaleDateString() : ''}</div>
                <Link to={`/blog/${p.slug || p.id}`} className="text-blue-700 font-medium hover:underline">Read More →</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
