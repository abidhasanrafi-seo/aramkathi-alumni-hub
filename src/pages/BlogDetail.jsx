import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { displayUrl } from '../lib/image';

export default function BlogDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      setLoading(true);
      let { data } = await supabase.from('blog_posts').select('*').eq('slug', slug).single();
      if (!data) {
        const r = await supabase.from('blog_posts').select('*').eq('id', slug).single();
        data = r.data;
      }
      setPost(data);
      setLoading(false);
    })();
  }, [slug]);
  if (loading) return <div className="max-w-3xl mx-auto px-4 py-16">Loading...</div>;
  if (!post) return <div className="max-w-3xl mx-auto px-4 py-16">Post not found.</div>;
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <Link to="/blog" className="text-blue-700 hover:underline mb-4 inline-block">← Back to Blog</Link>
      <h1 className="text-4xl font-bold text-blue-900 mb-4">{post.title}</h1>
      <div className="text-sm text-slate-500 mb-6">{post.published_at ? new Date(post.published_at).toLocaleDateString() : ''} {post.seo_title && `· ${post.seo_title}`}</div>
      {post.featured_image && <img src={displayUrl(post.featured_image)} alt={post.title} className="w-full rounded-xl mb-6 object-cover" />}
      <div className="prose max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">{post.content}</div>
    </div>
  );
}
