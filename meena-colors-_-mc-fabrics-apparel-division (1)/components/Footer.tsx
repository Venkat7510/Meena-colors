
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Heart, Shield, Award, CheckCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-24 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-slate-950 leading-none uppercase">
                MEENA <span className="text-blue-600">COLORS</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs font-medium italic">
              "Developing premium hosiery from concept to fruition and beyond. Vertical mastery from yarn to finishing."
            </p>
            <div className="flex flex-col space-y-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-[10px] font-black text-blue-600 uppercase tracking-widest">
                  <Shield className="w-3 h-3" />
                  <span>ISO 9001:2015</span>
                </div>
                <div className="flex items-center space-x-2 text-[10px] font-black text-green-600 uppercase tracking-widest">
                  <Award className="w-3 h-3" />
                  <span>GOTS CERTIFIED</span>
                </div>
                <div className="flex items-center space-x-2 text-[10px] font-black text-blue-400 uppercase tracking-widest">
                  <CheckCircle className="w-3 h-3" />
                  <span>OEKO-TEX® COMPLIANT</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8">Tiruppur HQ</h4>
            <div className="space-y-6 text-sm text-slate-500 font-medium">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <address className="not-italic leading-relaxed">
                  Ravi Seviappan (Managing Director)<br />
                  No: 22 BNV Nagar West, College Road,<br />
                  Tiruppur - 641602, India
                </address>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>purchase@meenacolors.net</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8">UK Hub</h4>
            <div className="space-y-6 text-sm text-slate-500 font-medium">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span className="leading-relaxed">Ramanathan Subramaniam<br />Director (UK Operations)<br />Bristol, United Kingdom</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-blue-600" />
                <span>+44 7786 159555</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-blue-600" />
                <span>ram@meenacolors.net</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} Meena Colors.</p>
          <div className="flex items-center space-x-8">
            <a href="#" className="hover:text-slate-900 transition-colors">5S Policy</a>
            <div className="flex items-center space-x-2">
              <Heart className="w-3 h-3 text-red-500 fill-red-500" />
              <span>India Hub</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
