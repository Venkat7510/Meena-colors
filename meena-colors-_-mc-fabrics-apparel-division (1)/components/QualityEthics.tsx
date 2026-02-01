
import React from 'react';
import { Target, Heart, Layers } from 'lucide-react';

const QualityEthics: React.FC = () => {
  const pillars = [
    {
      icon: <Target className="w-8 h-8 text-blue-600" />,
      title: "Quality as Culture",
      description: "Our commitment extends beyond final inspection. Quality is embedded in yarn selection, fabric finishing, and cutting precision to eliminate returns and rework."
    },
    {
      icon: <Heart className="w-8 h-8 text-blue-600" />,
      title: "Ethical Manufacturing",
      description: "We adhere to rigorous social compliance standards, ensuring fair wages, safe conditions, and transparent reporting across our entire Indian supply chain."
    },
    {
      icon: <Layers className="w-8 h-8 text-blue-600" />,
      title: "Operational Maturity",
      description: "Advanced process controls and real-time production tracking ensure repeatability and on-time delivery for high-volume seasonal programs."
    }
  ];

  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-1">
            <h2 className="text-3xl font-bold text-slate-900 leading-tight mb-6">
              Minimizing Risk, <br />
              <span className="text-blue-600 underline underline-offset-8">Maximizing Value.</span>
            </h2>
            <p className="text-slate-600 leading-relaxed">
              For UK and EU buyers, sourcing from India shouldn't feel like a leap of faith. MC Fabrics provides the operational maturity required to scale brands without reputational risk.
            </p>
          </div>
          
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
            {pillars.map((pillar, i) => (
              <div key={i} className="space-y-6">
                <div className="p-3 bg-blue-50 inline-block rounded-sm">
                  {pillar.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-900">{pillar.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityEthics;
