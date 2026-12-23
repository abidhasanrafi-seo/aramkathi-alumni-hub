import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { displayUrl } from '../lib/image';

export default function Memories() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(null);
  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('gallery_images').select('*').order('created_at', { ascending: false });
      setItems(data || []);
    })();
  }, []);
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">School Memories & Gallery</h1>
      {items.length === 0 ? (
        <p className="text-slate-600">No memories uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((m) => (
            <button key={m.id} onClick={() => setActive(m)} className="overflow-hidden rounded-xl shadow-sm hover:shadow-md text-left">
              <img src={displayUrl(m.url)} alt={m.caption || 'Memory'} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
              {m.caption && <div className="p-2 text-sm text-slate-600">{m.caption}</div>}
            </button>
          ))}
        </div>
      )}
      {active && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setActive(null)}>
          <div className="max-w-3xl w-full" onClick={e => e.stopPropagation()}>
            <img src={displayUrl(active.url)} alt={active.caption || 'Memory'} className="w-full max-h-[80vh] object-contain rounded-lg" />
            {active.caption && <p className="text-white text-center mt-3">{active.caption}</p>}
            {active.event_date && <p className="text-slate-300 text-center text-sm mt-1">{active.event_date}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
