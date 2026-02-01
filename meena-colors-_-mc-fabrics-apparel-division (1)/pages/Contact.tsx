
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, ShieldCheck, Award, CheckCircle, Globe } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    email: '',
    scope: ''
  });

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry: ${formData.brand}`);
    const body = encodeURIComponent(
      `Project Inquiry Details:\n\n` +
      `Contact Name: ${formData.name}\n` +
      `Brand / Entity: ${formData.brand}\n` +
      `Email: ${formData.email}\n\n` +
      `Scope of Project:\n${formData.scope}`
    );
    window.location.href = `mailto:purchase@meenacolors.net?subject=${subject}&body=${body}`;
  };

  return (
    <div id="project-inquiry" className="pt-32 animate-in fade-in duration-700 bg-white min-h-screen">
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <h1 className="text-6xl lg:text-7xl font-extrabold text-slate-950 tracking-tighter leading-none">Global <br /><span className="serif italic font-normal text-blue-600">Partnership.</span></h1>
              <p className="text-xl text-slate-600 font-medium leading-relaxed">
                Strategic sourcing across continents. Connect with our regional directors for world-class textile solutions.
              </p>
            </div>

            <div className="space-y-10">
              <div className="grid grid-cols-1 gap-6">
                {/* India Commercial Hub - Primary Tile */}
                <div className="space-y-3">
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">India Commercial Hub</div>
                  <div className="p-8 bg-blue-50/40 border border-blue-100 rounded-sm space-y-3 shadow-sm hover:border-blue-300 transition-colors">
                    <div className="font-extrabold text-xl text-slate-900 leading-tight uppercase tracking-tight">Managing Director:<br />Ravi Seviappan</div>
                    <div className="flex items-center space-x-3 text-slate-700 font-semibold text-sm">
                      <Phone className="w-4 h-4 text-blue-600" />
                      <span>+91 936642266</span>
                    </div>
                    <div className="flex items-center space-x-3 text-slate-700 font-semibold text-sm">
                      <Mail className="w-4 h-4 text-blue-600" />
                      <span>purchase@meenacolors.net</span>
                    </div>
                  </div>
                </div>

                {/* UK Hub */}
                <div className="space-y-3">
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">UK Commercial Hub</div>
                  <div className="p-8 bg-slate-50 border border-slate-100 rounded-sm space-y-3 shadow-sm hover:border-blue-200 transition-colors">
                    <div className="font-extrabold text-xl text-slate-900 leading-tight uppercase tracking-tight">Commercial Director:<br />Ramanathan Subramaniam</div>
                    <div className="flex items-center space-x-3 text-slate-700 font-semibold text-sm">
                      <Phone className="w-4 h-4 text-blue-600" />
                      <span>+44 7786 159555</span>
                    </div>
                    <div className="flex items-center space-x-3 text-slate-700 font-semibold text-sm">
                      <Mail className="w-4 h-4 text-blue-600" />
                      <span>ram@meenacolors.net</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* General Inquiries */}
              <div className="space-y-4">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Global Sourcing HQ</div>
                <div className="space-y-4 text-slate-600 font-medium">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <address className="not-italic text-sm">
                      Meena Colors (Apparel Division)<br />
                      No: 22 BNV Nagar West, College Road,<br />
                      Tiruppur - 641602, Tamil Nadu, India
                    </address>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-10 lg:p-16 border border-slate-100 shadow-2xl shadow-slate-100 rounded-sm">
            <h3 className="text-3xl font-extrabold text-slate-950 mb-8 tracking-tight">Project Inquiry</h3>
            <form className="space-y-8" onSubmit={handleInquiry}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Contact Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-sm outline-none focus:border-blue-600 transition-all font-bold text-slate-950" 
                    placeholder="Full Name" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Brand / Entity</label>
                  <input 
                    required
                    type="text" 
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-sm outline-none focus:border-blue-600 transition-all font-bold text-slate-950" 
                    placeholder="Brand Name" 
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-sm outline-none focus:border-blue-600 transition-all font-bold text-slate-950" 
                    placeholder="strategic@partnership.com" 
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Scope of Project</label>
                  <textarea 
                    required
                    rows={5} 
                    value={formData.scope}
                    onChange={(e) => setFormData({...formData, scope: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 p-4 rounded-sm outline-none focus:border-blue-600 transition-all font-bold text-slate-950" 
                    placeholder="Production needs, fabric specs, and volume requirements..."
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="w-full py-5 bg-blue-600 text-white font-black uppercase tracking-widest rounded-sm hover:bg-slate-950 shadow-xl transition-all">
                    Initiate Discussion
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
