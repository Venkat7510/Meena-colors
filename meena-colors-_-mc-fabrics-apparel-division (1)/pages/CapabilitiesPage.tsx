
import React from 'react';
import { 
  Scissors, Factory, ShieldCheck, Palette, Microscope, ChevronRight, 
  Wind, Droplets, CheckCircle, Award, Package, Users, Target
} from 'lucide-react';

const CapabilitiesPage: React.FC = () => {
  return (
    <div className="pt-32 animate-in fade-in duration-700 bg-white">
      {/* Introduction */}
      <section className="pb-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-4xl space-y-6">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600">Technical Mastery</h2>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 tracking-tighter leading-none">Infrastructure for <br /><span className="serif italic font-normal text-blue-600">Guaranteed Perfection.</span></h1>
          <p className="text-lg lg:text-xl text-slate-600 font-medium leading-relaxed">
            We operate in a vertically integrated environment, controlling the process from <span className="text-slate-900 font-bold">Yarn to Finishing</span>. Our focus on quality and compliance ensures we meet the most rigorous global standards for knitted and hosiery garments.
          </p>
        </div>
      </section>

      {/* Infrastructure List Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-slate-900 border-b-2 border-blue-600 pb-4 inline-block">Infrastructure</h3>
            <ul className="space-y-6">
              {[
                { label: "Spinning", desc: "Premium yarn sourcing and fiber control." },
                { label: "Knitting", desc: "State-of-the-art knitting units for 100% cotton and hosiery." },
                { label: "Yarn & Fabric Dyeing", desc: "MNC-grade chemical processing and color fastness." },
                { label: "Printing & Embroidery", desc: "In-house creative detailing and embellishments." },
                { label: "Sewing & Finishing", desc: "Precision garmenting and high-grade steam pressing." }
              ].map((item, i) => (
                <li key={i} className="group">
                  <div className="flex items-center space-x-3 text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span>{item.label}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium ml-5 mt-1">{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-white p-10 rounded-sm shadow-sm border border-slate-100 space-y-6 hover-lift">
              <h4 className="text-xl font-bold text-slate-900 uppercase tracking-tight">5S Standards & Compliance</h4>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                "From knitting to finishing, we meet all certifications and compliance." We implement <strong>Sort, Set in order, Shine, Standardize, and Sustain</strong> to ensure an error-free production floor.
              </p>
              <div className="flex items-center space-x-4 pt-4">
                 <CheckCircle className="w-10 h-10 text-blue-600 stroke-1" />
                 <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-tight">Operational<br />Excellence</div>
              </div>
            </div>
            <div className="bg-white p-10 rounded-sm shadow-sm border border-slate-100 space-y-6 hover-lift">
              <h4 className="text-xl font-bold text-slate-900 uppercase tracking-tight">ISO Certified MC Fabrics</h4>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                Our ISO 9001:2015 certification reflects our commitment to world-class quality management, ensuring every garment shipped meets buyer-specific perfection.
              </p>
              <div className="flex items-center space-x-4 pt-4">
                 <ShieldCheck className="w-10 h-10 text-blue-600 stroke-1" />
                 <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-tight">ISO 9001:2015<br />Certified Unit</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl space-y-12">
            <div className="space-y-4">
              <h3 className="text-4xl font-bold text-slate-900 tracking-tight">Committed to <span className="text-blue-600 serif italic font-normal">Sustainability.</span></h3>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                "Meeting all international standards." We lead the way in Tiruppur with energy-efficient manufacturing and responsible resource management.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-blue-50 rounded-sm flex-shrink-0">
                  <Droplets className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Zero Discharge Policy (ZLD)</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    Our dyeing units operate on a strictly enforced Zero Liquid Discharge system, ensuring 100% water recovery.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-green-50 rounded-sm flex-shrink-0">
                  <Wind className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Energy Sustainability</h4>
                  <p className="text-sm text-slate-500 leading-relaxed font-medium">
                    Integration of renewable energy and optimized heat recovery systems across knitting and garmenting units.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Material Specialties */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
             <div className="space-y-4">
               <h3 className="text-4xl font-bold text-slate-900 tracking-tight">Scientific Fiber Selection.</h3>
               <p className="text-slate-600 font-medium leading-relaxed">
                 We specialize in <span className="text-slate-900 font-bold italic">100% Cotton Hosiery</span>. Our expertise includes cotton blends and bespoke fabric engineering.
               </p>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               <div className="p-8 bg-white border border-slate-100 rounded-sm space-y-4 shadow-sm">
                 <Microscope className="w-8 h-8 text-blue-600" />
                 <h5 className="font-bold text-slate-900">Concept to Fruition</h5>
                 <p className="text-xs text-slate-500">Developing products with scientific chemical foundations for superior hand-feel.</p>
               </div>
               <div className="p-8 bg-white border border-slate-100 rounded-sm space-y-4 shadow-sm">
                 <Target className="w-8 h-8 text-blue-600" />
                 <h5 className="font-bold text-slate-900">Trendsetter</h5>
                 <p className="text-xs text-slate-500">Leveraging 30+ years of dyes and chemical dominance to set trends.</p>
               </div>
             </div>
          </div>
          
          <div className="space-y-10 bg-white p-12 lg:p-16 rounded-sm border border-slate-100 shadow-sm">
             <h4 className="text-2xl font-bold text-slate-900 tracking-tight leading-none">Production Categories</h4>
             <div className="space-y-8">
               {[
                 { cat: "Infant & Child Care", items: "Newborn Essentials, Soft Basics, Hosiery Kits" },
                 { cat: "Youth & Kids wear", items: "Knitted T-shirts, Fashion Polos, Active Baselines" },
                 { cat: "Women's & Men's apparel", items: "Premium Hosiery, Hoodies, Technical Knits" }
               ].map((line, i) => (
                 <div key={i} className="border-b border-slate-100 pb-6 flex justify-between items-center group cursor-pointer">
                   <div>
                     <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{line.cat}</div>
                     <div className="text-xs text-slate-400 font-medium mt-1 italic">{line.items}</div>
                   </div>
                   <ChevronRight className="w-4 h-4 text-slate-300" />
                 </div>
               ))}
             </div>
             <div className="pt-6">
                <p className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em] italic">From Yarn to Finishing - 100% Cotton Specialists</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CapabilitiesPage;
