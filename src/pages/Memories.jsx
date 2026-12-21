import { useState } from 'react';
import { IMAGES } from '../config/images';

export default function Memories() {
  const imgs = [IMAGES.hero, IMAGES.building, IMAGES.campus, IMAGES.playground, IMAGES.events, IMAGES.photo6, IMAGES.photo7, IMAGES.photo8];
  const [active, setActive] = useState(null);
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">School Memories & Gallery</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {imgs.map((src, i) => (
          <button key={i} onClick={() => setActive(src)} className="overflow-hidden rounded-xl shadow-sm hover:shadow-md">
            <img src={src} alt={`Memory ${i+1}`} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
          </button>
        ))}
      </div>
      {active && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setActive(null)}>
          <img src={active} alt="preview" className="max-w-[90vw] max-h-[90vh] rounded-lg" />
        </div>
      )}
    </div>
  );
}
