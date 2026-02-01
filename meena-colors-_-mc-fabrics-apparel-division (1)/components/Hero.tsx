
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MoveRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10 animate__animated animate__fadeInUp">
          {/* Tagline updated and forced to one line */}
          <div className="inline-flex items-center px-4 lg:px-6 py-3 border border-slate-200 rounded-sm bg-white shadow-sm max-w-full">
            <span className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] text-blue-600 leading-none whitespace-nowrap">
              VERTICALLY INTEGRATED FIBER-TO-FABRIC MANUFACTURING
            </span>
          </div>
          
          <h1 className="text-3xl lg:text-5xl font-extrabold leading-[1.1] text-slate-950 tracking-tighter text-balance">
            World-class apparel manufacturing, <br />
            <span className="serif italic font-normal text-blue-600">delivered.</span>
          </h1>
          
          <p className="text-lg text-slate-600 max-w-xl leading-relaxed font-medium">
            We manufacture premium 100% cotton hosiery and knitted garments from 'Design to Delivery' through intelligent production systems - offering global partners world class collections in a hassle free manner with guaranteed perfection.
          </p>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/contact" 
              className="w-full sm:w-auto px-10 py-5 bg-slate-950 text-white font-bold rounded-sm hover:bg-blue-600 transition-all flex items-center justify-center space-x-3 shadow-xl"
            >
              <span>Explore Partnership</span>
              <div className="p-1 bg-white/10 rounded-full">
                <MoveRight className="w-5 h-5" />
              </div>
            </Link>
            <Link 
              to="/capabilities" 
              className="w-full sm:group flex items-center space-x-2 text-slate-950 font-bold uppercase tracking-widest text-[10px] hover:text-blue-600 transition-colors"
            >
              <span>Our Infrastructure</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="pt-10 border-t border-slate-100 flex items-center space-x-12">
            <div>
              <div className="text-2xl font-black text-slate-950">30+</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold leading-none">Years Legacy</div>
            </div>
            <div className="flex flex-col">
              <div className="text-2xl font-black text-slate-950">ISO</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold leading-none">Certified</div>
            </div>
            <div>
              <div className="text-2xl font-black text-slate-950">GOTS</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold leading-none">Compliant</div>
            </div>
          </div>
        </div>

        <div className="relative animate__animated animate__fadeIn">
          {/* Cotton yarn and raw cotton imagery */}
          <div className="rounded-sm overflow-hidden shadow-2xl aspect-[4/5] bg-slate-50 relative border border-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover transition-all duration-1000" 
              alt="100% Cotton Yarn and Production"
            />
            {/* Overlay Text */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <div className="bg-white/95 backdrop-blur-sm p-8 shadow-2xl border-l-4 border-blue-600 rounded-sm">
                <div className="text-blue-600 font-black text-2xl lg:text-3xl leading-tight italic">
                  100% Cotton.
                </div>
                <div className="text-[11px] font-bold text-slate-900 uppercase tracking-widest mt-2 leading-tight">
                  Meena Colors Apparel Division
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
