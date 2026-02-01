
import React, { useState } from 'react';
import { Target, Eye, ShieldCheck, Zap, Users, Handshake, ShieldCheck as ShieldIcon } from 'lucide-react';

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'vision' | 'mission'>('vision');

  return (
    <div className="pt-32 animate-in fade-in duration-700 bg-white overflow-hidden">
      {/* Header */}
      <section className="pb-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-4xl space-y-6">
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-950 tracking-tighter leading-none">
            30+ Years of <br />
            <span className="serif italic font-normal text-blue-600">Technological Command.</span>
          </h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-3xl">
            "Our focus on technology and innovation has helped us emerge as a trendsetter." Our expertise lies in developing products from concept to fruition and beyond.
          </p>
        </div>
      </section>

      {/* Vision & Mission Tabs */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex justify-center space-x-8 mb-16">
            <button 
              onClick={() => setActiveTab('vision')}
              className={`pb-4 text-xs font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'vision' ? 'border-blue-600 text-slate-950' : 'border-transparent text-slate-400'}`}
            >
              Our Vision
            </button>
            <button 
              onClick={() => setActiveTab('mission')}
              className={`pb-4 text-xs font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'mission' ? 'border-slate-300 text-slate-950' : 'border-transparent text-slate-400'}`}
            >
              Our Mission
            </button>
          </div>

          <div className="min-h-[220px] text-center animate__animated animate__fadeIn">
            {activeTab === 'vision' ? (
              <div className="space-y-6">
                <Eye className="w-12 h-12 text-blue-600 mx-auto stroke-1" />
                <p className="text-2xl lg:text-3xl text-slate-900 font-bold leading-tight">
                  To define the next era of ethical and sustainable textile production in the Tiruppur cluster, setting global benchmarks for compliance and technological trendsetting.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <Target className="w-12 h-12 text-blue-400 mx-auto stroke-1" />
                <p className="text-2xl lg:text-3xl text-slate-900 font-bold leading-tight">
                  To deliver guaranteed perfection in 100% cotton hosiery and knitted garments through a vertically integrated ecosystem—ensuring a hassle-free sourcing experience.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24 text-center">
            {/* Quality */}
            <div className="space-y-8 flex flex-col items-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 shadow-sm">
                <ShieldIcon className="w-10 h-10 text-slate-950 stroke-1" />
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-black uppercase tracking-[0.2em] text-slate-950">Quality</h3>
                <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-[280px]">
                  Well established 'Total Quality' framework ensuring full compliance setting policies and procedures that supports sustainable and safe methods of production.
                </p>
              </div>
            </div>

            {/* Value */}
            <div className="space-y-8 flex flex-col items-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 shadow-sm">
                <Users className="w-10 h-10 text-slate-950 stroke-1" />
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-black uppercase tracking-[0.2em] text-slate-950">Value</h3>
                <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-[280px]">
                  Striving to continuously create and deliver products that offer significantly more value to customers, exceeding expectations.
                </p>
              </div>
            </div>

            {/* Integrity */}
            <div className="space-y-8 flex flex-col items-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 shadow-sm">
                <Handshake className="w-10 h-10 text-slate-950 stroke-1" />
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-black uppercase tracking-[0.2em] text-slate-950">Integrity</h3>
                <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-[280px]">
                  Honoring commitments through an ethical, honest, transparent culture that permeates our entire organizational ecosystem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Details - Layout adjusted to remove image */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-slate-200 pb-12">
               <h2 className="text-4xl font-extrabold text-slate-950 tracking-tighter leading-tight">Meena Colors Heritage.</h2>
               <div className="bg-white px-10 py-8 shadow-xl rounded-sm border border-slate-50 flex-shrink-0">
                  <div className="text-center">
                    <div className="text-5xl font-black text-blue-600 leading-none">30+</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-3">Years of Excellence</div>
                  </div>
               </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div className="space-y-6">
                <p className="text-xl text-slate-700 leading-relaxed font-semibold italic">
                  "Converting scientific chemical mastery into world-class knitted collections with absolute precision."
                </p>
                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                  We hold dominance in the dyes and chemical sector in Tiruppur. This deep scientific foundation allows us to engineer fabrics with superior hand-feel, vibrant color fastness, and 100% safety compliance.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                     <ShieldCheck className="w-5 h-5 text-blue-700" />
                     <div className="font-black text-slate-950 uppercase tracking-tight text-sm">GOTS & Oeko-Tex</div>
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">Certified ethical textile processing ensuring 100% human-ecological safety.</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                     <Zap className="w-5 h-5 text-blue-600" />
                     <div className="font-black text-slate-950 uppercase tracking-tight text-sm">Trendsetting Output</div>
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">Leveraging our chemical dominance to produce unmatched fabric finishes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
