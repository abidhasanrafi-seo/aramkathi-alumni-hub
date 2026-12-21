import { Link } from 'react-router-dom';
import { GraduationCap, Briefcase, Globe, ExternalLink } from 'lucide-react';

export default function Creator() {
  const socials = [
    { icon: ExternalLink, label: 'Portfolio', url: 'https://abidhasanrafi-seo.github.io/' },
    { icon: ExternalLink, label: 'Facebook', url: 'https://web.facebook.com/abid.hasan.rafi.731010' },
    { icon: ExternalLink, label: 'Instagram', url: 'https://www.instagram.com/ab_id9630/?hl=en' },
    { icon: ExternalLink, label: 'LinkedIn', url: 'https://www.linkedin.com/in/abid-hasan-rafi-392333329/' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8 md:p-12 text-center">
        <div className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-4 border-4 border-blue-100">
          <img src="https://github.com/user-attachments/assets/33cc8b3b-a5c0-4756-bce6-0fbb1b9a35ce" alt="Abid Hasan Rafi" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl font-bold text-blue-900">Abid Hasan Rafi</h1>
        <p className="text-slate-600 mt-2">BBA Student, Canadian University of Bangladesh (CUB)</p>
        <p className="text-slate-600">MicroDeft</p>

        <div className="mt-8 grid md:grid-cols-2 gap-6 text-left">
          <div className="bg-slate-50 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2"><GraduationCap size={20} /> Education</h2>
            <p className="text-slate-700">BBA Student, Canadian University of Bangladesh (CUB).</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2"><Briefcase size={20} /> Workplace</h2>
            <p className="text-slate-700">MicroDeft</p>
          </div>
        </div>

        <div className="mt-6 bg-slate-50 rounded-xl p-6 text-left">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">Professional Interests</h2>
          <div className="flex flex-wrap gap-2">
            {['SEO', 'Digital Marketing', 'Website Development', 'AI'].map(s => (
              <span key={s} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">{s}</span>
            ))}
          </div>
        </div>

        <div className="mt-6 bg-slate-50 rounded-xl p-6 text-left">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">Online Profiles</h2>
          <div className="flex flex-wrap gap-3">
            {socials.map(s => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-blue-50 hover:text-blue-900 transition">
                <s.icon size={18} /> {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <Link to="/" className="text-blue-700 hover:underline">← Back to Aramkathi Alumni Hub</Link>
        </div>
      </div>
    </div>
  );
}
