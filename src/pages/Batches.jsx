import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Batches() {
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const cur = new Date().getFullYear();
  const years = [];
  for (let y = 1973; y <= cur + 3; y++) years.push(y);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('alumni_profiles').select('ssc_batch');
      const c = {};
      (data || []).forEach(r => { c[r.ssc_batch] = (c[r.ssc_batch] || 0) + 1; });
      setCounts(c);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Batch Directory</h1>
      <p className="text-slate-600 mb-8">Explore alumni by SSC passing year. Each year has its own section.</p>
      {loading ? <p>Loading...</p> : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {years.map(y => (
            <div key={y} className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm hover:shadow-md transition">
              <div className="text-xl font-bold text-blue-900">{y} Batch</div>
              <div className="text-sm text-slate-500 mt-1">{counts[y] || 0} Registered Alumni</div>
              <Link to={`/batches/${y}`} className="mt-3 inline-block text-sm text-blue-700 hover:underline">Explore Batch</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
