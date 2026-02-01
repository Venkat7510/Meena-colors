
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Legacy & Mission', path: '/about' },
    { label: 'Infrastructure', path: '/capabilities' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Link to="/" className="flex flex-col group">
          <div className="flex items-center">
            <span className="text-2xl lg:text-3xl font-black tracking-tighter text-slate-950 leading-none uppercase">
              MEENA <span className="text-blue-600">COLORS</span>
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[11px] font-bold uppercase tracking-[0.15em] transition-all hover:text-blue-600 ${
                location.pathname === link.path ? 'text-blue-600' : 'text-slate-600'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            to="/contact#project-inquiry" 
            className="px-8 py-3 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-sm hover:bg-slate-950 transition-all shadow-lg shadow-blue-100"
          >
            Contact us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-slate-950" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white fixed inset-0 z-40 p-8 flex flex-col space-y-8 animate__animated animate__fadeIn">
          <div className="flex justify-between items-center mb-12">
             <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tighter text-slate-950 uppercase">MEENA <span className="text-blue-600">COLORS</span></span>
            </div>
            <button onClick={() => setIsOpen(false)}><X className="w-8 h-8 text-slate-950" /></button>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-2xl font-bold text-slate-950"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            to="/contact#project-inquiry" 
            className="w-full py-4 bg-blue-600 text-white text-center font-bold uppercase tracking-widest rounded-sm"
            onClick={() => setIsOpen(false)}
          >
            Contact us
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
