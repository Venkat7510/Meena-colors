
import React from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Palette, Layers, ChevronRight, Microscope, Target, Users, Factory, Award, MoveRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="bg-white">
      <Hero />

      {/* Stats Section with Tile Style matching screenshot */}
      <section className="py-24 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Stat Box 1 - Matching "100% Cotton Focus" Style */}
            <div className="bg-white p-12 lg:p-20 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center space-y-6 rounded-sm animate__animated animate__fadeInUp">
              <div className="text-6xl lg:text-8xl font-black text-slate-950 tracking-tighter">30+</div>
              <div className="text-sm lg:text-lg font-bold text-slate-400 uppercase tracking-[0.25em] leading-none">
                Years of business legacy & expertise
              </div>
            </div>

            {/* Stat Box 2 - Matching Style */}
            <div className="bg-white p-12 lg:p-20 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center space-y-6 rounded-sm animate__animated animate__fadeInUp" style={{ animationDelay: '0.2s' }}>
              <div className="text-6xl lg:text-8xl font-black text-slate-950 tracking-tighter">55+</div>
              <div className="text-sm lg:text-lg font-bold text-slate-400 uppercase tracking-[0.25em] leading-none">
                World-class clients
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Legacy & Tech Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-6 space-y-8">
              {/* Consistency in tile formatting exactly as hero */}
              <div className="inline-flex items-center px-6 py-3 border border-slate-200 rounded-sm bg-white shadow-sm">
                <span className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-blue-600 leading-none">
                  Trendsetting Innovation
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-950 leading-tight tracking-tight">
                Developing products from <span className="serif italic font-normal text-blue-600">concept to fruition and beyond.</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                Our constant focus on technology and innovation has helped us emerge as a trendsetter in the garment industry. We manufacture and deliver 100% cotton hosiery and knitted garments in a hassle-free manner.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  "Controlled Fiber Sourcing",
                  "In-House Knitting Units",
                  "High-Precision Dyeing",
                  "Guaranteed Perfection"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3 text-slate-700 font-bold text-sm">
                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-10 rounded-sm shadow-sm border border-slate-100 hover-lift">
                <Palette className="w-10 h-10 text-blue-700 mb-6" />
                <h4 className="text-xl font-bold text-slate-950 mb-4">Meena Colors</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  The flagship heritage. Dominance in dyes and chemicals via Meena Colors and our allied agencies for over 3 decades.
                </p>
              </div>
              <div className="bg-slate-50 p-10 rounded-sm shadow-sm border border-slate-100 hover-lift mt-0 sm:mt-12">
                <Layers className="w-10 h-10 text-blue-600 mb-6" />
                <h4 className="text-xl font-bold text-slate-950 mb-4">MC Fabrics</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  Our premier apparel division. Converting scientific chemical mastery into world-class knitted collections with absolute precision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600 leading-none">Our Production Depth</h2>
            <h3 className="text-4xl lg:text-5xl font-bold text-slate-950 tracking-tighter text-balance">Manufacturing Specialties.</h3>
            <p className="text-slate-500 font-medium italic">Retaining the highest standards of quality from fiber to final fabric.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { 
                title: "Infant & Child Care", 
                desc: "Certified soft-touch 100% cotton essentials for the delicate needs of newborns.",
                img: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=800"
              },
              { 
                title: "Kids & Youth Wear", 
                desc: "Fashion-forward knitted wear designed for durability and high activity.",
                img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800"
              },
              { 
                title: "Adult Knitted Collections", 
                desc: "Premium Polos, Activewear, and Basics manufactured with scientific precision.",
                img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800"
              }
            ].map((cat, i) => (
              <div key={i} className="group flex flex-col space-y-6">
                <div className="aspect-[4/5] overflow-hidden bg-slate-100 rounded-sm">
                  <img src={cat.img} alt={cat.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-slate-950">{cat.title}</h4>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link 
              to="/capabilities" 
              className="inline-flex items-center space-x-3 px-12 py-5 bg-slate-950 text-white font-black uppercase tracking-widest text-[10px] rounded-sm hover:bg-blue-600 transition-all shadow-xl"
            >
              <span>View All Infrastructure</span>
              <MoveRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Vertical Integration Details - Identical Tile Sizing */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
             <div className="space-y-4">
               <h3 className="text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tighter">"From Fiber to Fabric."</h3>
               <p className="text-lg text-slate-600 font-medium leading-relaxed italic">
                 "We control the quality from the spinning mill to the final sewing unit. Absolute reliability in a hassle-free manner."
               </p>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               <div className="flex items-start space-x-4">
                 <div className="w-10 h-10 bg-slate-50 shadow-sm flex items-center justify-center rounded-sm flex-shrink-0">
                    <Microscope className="w-5 h-5 text-blue-700" />
                 </div>
                 <div>
                   <h5 className="font-bold text-slate-950 mb-1">Technical Blends</h5>
                   <p className="text-xs text-slate-500 font-medium">Developing products with scientific precision from concept to fruition.</p>
                 </div>
               </div>
               <div className="flex items-start space-x-4">
                 <div className="w-10 h-10 bg-slate-50 shadow-sm flex items-center justify-center rounded-sm flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                 </div>
                 <div>
                   <h5 className="font-bold text-slate-950 mb-1">Guaranteed Perfection</h5>
                   <p className="text-xs text-slate-500 font-medium">ISO Certified processes with 5S operational standards.</p>
                 </div>
               </div>
             </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            {/* Box 1 - 100% Cotton Focus matching requested screenshot style */}
            <div className="bg-white p-12 rounded-sm shadow-sm border border-slate-100 flex flex-col justify-center text-center space-y-4 min-h-[280px]">
               <div className="text-5xl lg:text-7xl font-black text-slate-950">100%</div>
               <div className="text-[11px] lg:text-sm font-bold text-slate-400 uppercase tracking-[0.2em] leading-none">Cotton Focus</div>
            </div>
            {/* Box 2 - 30+ Years Legacy */}
            <div className="bg-blue-600 p-12 rounded-sm shadow-xl flex flex-col justify-center text-center space-y-4 text-white min-h-[280px]">
               <div className="text-5xl lg:text-7xl font-black italic">30+</div>
               <div className="text-[11px] lg:text-sm font-bold text-blue-100 uppercase tracking-[0.2em] leading-none">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
