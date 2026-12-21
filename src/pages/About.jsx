import { IMAGES } from '../config/images';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-blue-900 mb-6">About Our School</h1>
      <img src={IMAGES.building} alt="School" className="rounded-xl shadow-lg mb-8 w-full object-cover" />
      <div className="prose max-w-none text-slate-700 space-y-4">
        <p><strong>Official Name:</strong> Aramkathi Hazi Ibrahim Secondary School</p>
        <p><strong>Alternative Name:</strong> Aramkathi Hazi Ibrahim High School & College</p>
        <p><strong>Bangla Name:</strong> আরামকাঠী হাজী ইব্রাহীম মাধ্যমিক বিদ্যালয়</p>
        <p><strong>Established:</strong> 1973</p>
        <p><strong>EIIN:</strong> 103040</p>
        <p><strong>Founder:</strong> Moulavi Hasem Ali Akon</p>
        <p><strong>Location:</strong> Aramkati, Nesarabad (Swarupkati), Pirojpur, Bangladesh.</p>
        <p><strong>Education Board:</strong> Board of Intermediate and Secondary Education, Barisal.</p>
        <p>In 2000, the institution introduced a trade course.</p>
        <p>In the 2012–2013 academic session, it introduced Class XI.</p>
        <p className="mt-6 text-sm text-slate-500">References: https://www.barisalboard.gov.bd/103040 and https://www.sohopathi.com/aramkati-hazi-ibrahim-high-school-and-college/</p>
      </div>
    </div>
  );
}
