import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Calendar, Droplet, Heart } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { IMAGES } from '../config/images';

const quotes = [
  'শিক্ষা শুধু একটি সনদ নয়, এটি মানুষের চিন্তা ও ভবিষ্যৎ গড়ে তোলার শক্তি।',
  'একটি বিদ্যালয় শুধু পাঠদান করে না, এটি জীবনের জন্য মানুষ তৈরি করে।',
  'জ্ঞান অর্জনের কোনো শেষ নেই; প্রতিটি নতুন দিন শেখার একটি নতুন সুযোগ।',
  'সফলতার পথে এগিয়ে যাওয়ার সবচেয়ে বড় শক্তি হলো শিক্ষা, পরিশ্রম ও সততা।',
  'আমাদের শিকড় একটি বিদ্যালয়ে, কিন্তু আমাদের সম্ভাবনা ছড়িয়ে আছে পুরো পৃথিবীতে।',
  'বন্ধুত্ব, শিক্ষা ও স্মৃতি—এই তিনটি বন্ধন আমাদের আজীবন একসঙ্গে রাখে।',
];

export default function Home() {
  const [stats, setStats] = useState({ alumni: 0, batches: 0, donors: 0, connected: 0 });

  useEffect(() => {
    (async () => {
      const { count: alumni } = await supabase.from('alumni_profiles').select('*', { count: 'exact', head: true });
      const { count: batches } = await supabase.from('batches').select('*', { count: 'exact', head: true });
      const { count: donors } = await supabase.from('alumni_profiles').select('*', { count: 'exact', head: true }).eq('willing_to_donate_blood', true);
      setStats({ alumni: alumni || 0, batches: batches || 0, donors: donors || 0, connected: alumni || 0 });
    })();
  }, []);

  const statCards = [
    { icon: Users, label: 'Total Registered Alumni', value: stats.alumni },
    { icon: Calendar, label: 'Total Registered Batches', value: stats.batches },
    { icon: Droplet, label: 'Blood Donors', value: stats.donors },
    { icon: Heart, label: 'Alumni Connected', value: stats.connected },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[520px] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${IMAGES.hero})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-blue-900/60 to-slate-900/80" />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10 px-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to Aramkathi Alumni Hub</h1>
          <p className="text-xl md:text-2xl mb-3 text-blue-100">One School. Many Generations. One Connected Family.</p>
          <p className="text-base md:text-lg mb-8 text-slate-200 max-w-2xl mx-auto">Reconnect with your school friends, discover old memories, connect with former classmates, and become part of a growing alumni community.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-md font-semibold shadow-lg transition">Join Our Alumni Network</Link>
            <Link to="/directory" className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/40 rounded-md font-semibold transition">Explore Alumni</Link>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statCards.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 text-center border border-slate-100">
              <s.icon className="mx-auto mb-2 text-blue-800" size={28} />
              <div className="text-3xl font-bold text-blue-900">{s.value}</div>
              <div className="text-sm text-slate-600 mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* History preview */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-4">Our School, Our Roots</h2>
            <p className="text-slate-600 leading-relaxed mb-4">Aramkathi Hazi Ibrahim Secondary School was established in 1973 with the aim of bringing educational opportunities to the people of Aramkati and surrounding communities.</p>
            <p className="text-slate-600 leading-relaxed mb-6">The institution was founded through the initiative of local well-wishers, with Moulavi Hasem Ali Akon providing land for its establishment.</p>
            <Link to="/history" className="text-blue-800 font-semibold hover:underline">Read Full History →</Link>
          </div>
          <img src={IMAGES.building} alt="School building" className="rounded-xl shadow-lg w-full object-cover" />
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">School History Timeline</h2>
          <div className="space-y-6">
            {[
              { year: '1973', text: 'School Established.' },
              { year: '2000', text: 'Trade Course Introduced.' },
              { year: '2012–2013', text: 'Higher Secondary Education Introduced.' },
            ].map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="flex gap-6 items-start">
                <div className="w-24 shrink-0 text-right font-bold text-blue-800 text-lg">{t.year}</div>
                <div className="w-3 h-3 mt-2 rounded-full bg-blue-800 shrink-0" />
                <div className="text-slate-700">{t.text}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quotes */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">Inspiration Through Education</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <p className="text-slate-700 italic leading-relaxed bn">“{q}”</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
