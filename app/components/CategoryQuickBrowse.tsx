import Link from 'next/link';
import { Cpu, Zap, Microchip, Radio, ArrowUpRight } from 'lucide-react';

const categories = [
  { name: 'Microcontrollers', slug: 'modules', icon: <Cpu size={24} /> },
  { name: 'Sensors & Inputs', slug: 'sensors', icon: <Radio size={24} /> },
  { name: 'Power & Charging', slug: 'power', icon: <Zap size={24} /> },
  { name: 'ICs & Logic', slug: 'ics', icon: <Microchip size={24} /> },
];

export default function CategoryQuickBrowse() {
  return (
    <section className="py-16 px-6 lg:px-12 max-w-360 mx-auto bg-white">
      {/* Section Header - Typical of Anker's clean layout */}
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Browse by Category
          </h2>
          <p className="text-slate-500 mt-2 text-sm md:text-base">
            High-performance components for your next breakthrough.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {categories.map((cat) => (
          <Link 
            key={cat.name} 
            href={`/products?cat=${cat.slug}`}
            className="group relative overflow-hidden bg-[#f7f7f8] p-8 rounded-3xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 border border-transparent hover:border-slate-200"
          >
            {/* Top Row: Icon and Arrow */}
            <div className="mb-12 flex justify-between items-start">
              <div className="text-slate-800 group-hover:text-blue-600 transition-colors duration-300">
                {cat.icon}
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 text-blue-600">
                <ArrowUpRight size={20} />
              </div>
            </div>

            {/* Bottom Row: Text Content */}
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-slate-900 leading-tight">
                {cat.name}
              </h3>
              <p className="mt-2 text-xs font-semibold text-blue-600 tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Shop Now
              </p>
            </div>

            {/* Subtle Gradient Accent - Anker Style */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-transparent group-hover:bg-blue-600 transition-all duration-300" />
          </Link>
        ))}
      </div>
    </section>
  );
}