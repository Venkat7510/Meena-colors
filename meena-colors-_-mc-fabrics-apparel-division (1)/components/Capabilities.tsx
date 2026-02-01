
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CapabilitiesBrief: React.FC = () => {
  const categories = [
    {
      title: "Knitted Apparel",
      description: "From high-volume jersey programs to premium interlock and fleece collections.",
      items: ["Polos & T-shirts", "Hoodies & Sweats", "Performance Activewear", "Fashion Knitwear"],
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Woven Apparel",
      description: "Sophisticated tailoring and durable casual wear for adults and children.",
      items: ["Woven Shirts", "Casual Outerwear", "Chinos & Cargoes", "Children's Wear"],
      image: "https://images.unsplash.com/photo-1598501479155-90b53a3c10ee?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-blue-600 mb-4">Core Competencies</h2>
            <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
              A comprehensive manufacturing partner for Knitted & Woven collections.
            </h3>
          </div>
          <Link to="/capabilities" className="text-slate-900 font-bold flex items-center space-x-2 border-b-2 border-slate-900 pb-1 hover:text-blue-600 hover:border-blue-600 transition-all">
            <span>View Full Catalog</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {categories.map((cat, i) => (
            <div key={i} className="group relative bg-white border border-slate-200 overflow-hidden flex flex-col">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 lg:p-10 flex-grow">
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{cat.title}</h4>
                <p className="text-slate-600 mb-8">{cat.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  {cat.items.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-sm text-slate-500 font-medium italic">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesBrief;
