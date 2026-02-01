
import React from 'react';
import { Building2, Landmark, CheckCircle2 } from 'lucide-react';

const StrategicBridge: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 uppercase tracking-tight">The India-to-UK Advantage</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg italic">
            "Eliminating the friction of offshore sourcing through local accountability and global scale."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
          {/* Bristol Presence */}
          <div className="bg-slate-50 p-10 lg:p-14 border border-slate-100 flex flex-col justify-between">
            <div>
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm mb-8">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Meena Colors UK Limited</h3>
              <p className="text-slate-600 leading-relaxed mb-8">
                Based in Bristol, our UK entity acts as your local commercial bridge. We manage communication, contract handling, and logistics coordination in your time zone.
              </p>
              <ul className="space-y-4">
                {[
                  'Local accountability & contract law',
                  'Same-day response to inquiries',
                  'Logistics & customs management',
                  'Direct strategic consulting'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12 text-sm font-bold uppercase tracking-widest text-slate-400">Bristol, United Kingdom</div>
          </div>

          {/* India Strength */}
          <div className="bg-slate-900 p-10 lg:p-14 text-white flex flex-col justify-between">
            <div>
              <div className="bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mb-8">
                <Landmark className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Manufacturing Legacy</h3>
              <p className="text-slate-400 leading-relaxed mb-8">
                With deep roots in India's premier manufacturing hubs, MC Fabrics leverages over two decades of production expertise, ethical sourcing, and scalable factory networks.
              </p>
              <ul className="space-y-4">
                {[
                  'Advanced textile engineering',
                  'Ethical & compliant facilities',
                  'Scalable high-volume production',
                  'Bespoke material development'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-slate-200 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12 text-sm font-bold uppercase tracking-widest text-slate-500">Tiruppur & Delhi NCR, India</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StrategicBridge;
