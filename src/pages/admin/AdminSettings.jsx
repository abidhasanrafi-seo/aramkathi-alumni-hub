import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';

export default function AdminSettings() {
  const [settings, setSettings] = useState({});
  const [key, setKey] = useState('');
  const [value, setValue] = useState('');
  const load = async () => {
    const { data } = await supabase.from('site_settings').select('*');
    const obj = {};
    (data || []).forEach(s => { obj[s.key] = s.value; });
    setSettings(obj);
  };
  useEffect(() => { load(); }, []);
  const save = async () => {
    if (!key.trim()) return;
    await supabase.from('site_settings').upsert({ key: key.trim(), value }, { onConflict: 'key' });
    setKey(''); setValue('');
    load();
  };
  const remove = async (k) => {
    if (!confirm('Delete setting?')) return;
    await supabase.from('site_settings').delete().eq('key', k);
    load();
  };
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-4">Site Settings</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6 max-w-2xl">
        <h2 className="font-semibold mb-3">Add / Update Setting</h2>
        <div className="space-y-3">
          <input placeholder="Key (e.g. site_title)" value={key} onChange={e=>setKey(e.target.value)} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <textarea placeholder="Value" value={value} onChange={e=>setValue(e.target.value)} rows={3} className="w-full border border-slate-300 rounded-md px-3 py-2" />
          <button onClick={save} className="px-4 py-2 bg-blue-900 text-white rounded-md">Save</button>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100"><tr><th className="p-2 text-left">Key</th><th className="p-2 text-left">Value</th><th className="p-2 text-left">Actions</th></tr></thead>
          <tbody>
            {Object.entries(settings).map(([k, v]) => (
              <tr key={k} className="border-t border-slate-200">
                <td className="p-2 font-medium">{k}</td>
                <td className="p-2 max-w-md truncate">{v}</td>
                <td className="p-2"><button onClick={() => remove(k)} className="text-red-600 hover:underline">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {Object.keys(settings).length === 0 && <p className="text-slate-500 mt-4">No settings yet.</p>}
    </div>
  );
}
