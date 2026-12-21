import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold mb-3">Aramkathi Alumni Hub</h3>
          <p className="text-sm">Reconnect. Remember. Build Together.</p>
          <p className="text-xs mt-3 text-slate-400">Aramkathi Hazi Ibrahim Secondary School (Aramkathi Hazi Ibrahim High School & College) — Established 1973, EIIN 103040.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About Our School</Link></li>
            <li><Link to="/history" className="hover:text-white">School History</Link></li>
            <li><Link to="/directory" className="hover:text-white">Alumni Directory</Link></li>
            <li><Link to="/batches" className="hover:text-white">Batch Directory</Link></li>
            <li><Link to="/blood-donors" className="hover:text-white">Blood Donors</Link></li>
            <li><Link to="/memories" className="hover:text-white">Memories</Link></li>
            <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <p className="text-sm">Aramkati, Nesarabad (Swarupkati), Pirojpur, Bangladesh.</p>
          <p className="text-sm mt-2">Board of Intermediate and Secondary Education, Barisal.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Join</h4>
          <Link to="/register" className="inline-block px-4 py-2 bg-blue-700 text-white rounded-md text-sm hover:bg-blue-600">Register as Alumni</Link>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <span>© {new Date().getFullYear()} Aramkathi Alumni Hub. All rights reserved.</span>
          <span>
            Website Designed &amp; Developed by{' '}
            <a href="https://abidhasanrafi-seo.github.io/" target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-white underline">Abid Hasan Rafi</a>
            . For technical support or website-related issues, please{' '}
            <a href="https://abidhasanrafi-seo.github.io/" target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-white underline">contact</a>
            .
          </span>
        </div>
      </div>
    </footer>
  );
}
