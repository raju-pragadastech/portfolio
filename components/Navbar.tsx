
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? 'py-3' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className={`flex justify-between items-center px-6 md:px-10 rounded-full transition-all duration-500 border border-white/0 ${
          scrolled ? 'glass shadow-[0_0_50px_rgba(0,0,0,0.5)] border-white/10 py-3 scale-[0.98]' : 'bg-transparent py-0'
        }`}>
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative w-12 h-12 flex items-center justify-center overflow-hidden">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-0 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-blue-400 opacity-20 blur-sm"
               />
               <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-700 rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-500/20 group-hover:scale-110 transition-transform border border-white/10">
                <Zap size={20} className="fill-white" />
               </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black uppercase tracking-tighter text-white leading-none">
                RAJU <span className="text-blue-500">GADDAM</span>
              </span>
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] mt-1">Software Developer</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 hover:text-white transition-all hover:translate-y-[-1px] relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full" />
              </a>
            ))}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-8 py-3 bg-white text-slate-950 text-xs font-black uppercase tracking-widest rounded-full hover:bg-blue-500 hover:text-white transition-all shadow-xl shadow-blue-500/10"
            >
              Contact
            </motion.a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden w-11 h-11 flex items-center justify-center bg-slate-900 rounded-full text-white border border-white/10"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="md:hidden fixed inset-x-6 top-24 z-40"
          >
            <div className="glass border border-white/10 rounded-[2.5rem] p-10 shadow-2xl flex flex-col gap-6 text-center">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xl font-black uppercase tracking-widest text-white py-2"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="w-full text-center py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest mt-4"
                onClick={(e) => handleNavClick(e, '#contact')}
              >
                Connect Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
