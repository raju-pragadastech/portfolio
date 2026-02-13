
import React from 'react';
import { Terminal, Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../constants';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-500 py-14 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 text-white mb-6">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                <Terminal size={18} strokeWidth={3} />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase">Raju Gaddam</span>
            </div>
            <p className="max-w-md text-sm font-medium text-slate-500 mb-6 leading-relaxed">
              Full-stack engineer building scalable systems, maintainable architecture, and intuitive user experiences.
            </p>
            <div className="flex gap-6">
              {[
                { icon: <Github size={20} />, href: CONTACT_INFO.github },
                { icon: <Linkedin size={20} />, href: CONTACT_INFO.linkedin },
                { icon: <Twitter size={20} />, href: CONTACT_INFO.twitter }
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  whileHover={{ y: -5, color: '#fff', backgroundColor: '#1e293b' }}
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-slate-900 rounded-xl border border-white/5 transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-5">Section Guide</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm font-bold hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-5">Contact Info</h4>
            <ul className="space-y-2 text-sm font-bold">
              <li className="text-slate-300">{CONTACT_INFO.location}</li>
              <li className="text-blue-500">
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:underline">{CONTACT_INFO.email}</a>
              </li>
              <li className="text-slate-500">{CONTACT_INFO.phone}</li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-700">
            &copy; {new Date().getFullYear()} Raju Gaddam. 2024 Batch Engineer.
          </p>
          
          <motion.button 
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, backgroundColor: '#3b82f6', color: '#fff' }}
            className="w-12 h-12 bg-slate-900 border border-white/5 rounded-2xl flex items-center justify-center text-slate-500 transition-all shadow-xl"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
