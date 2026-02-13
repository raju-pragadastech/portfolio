import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { Target, Users, Zap, Search } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: <Zap size={24} className="text-blue-400" />,
      title: "Backend Scalability",
      desc: "Architecting high-concurrency systems using FastAPI and modern cloud patterns."
    },
    {
      icon: <Users size={24} className="text-indigo-400" />,
      title: "UI/UX Precision",
      desc: "Crafting beautiful, responsive interfaces that bridge function and aesthetic."
    },
    {
      icon: <Target size={24} className="text-blue-400" />,
      title: "Mobile First",
      desc: "Native-performance cross-platform applications with Dart and Flutter."
    },
    {
      icon: <Search size={24} className="text-indigo-400" />,
      title: "Data Intelligence",
      desc: "Optimized relational architectures for complex data relationship management."
    }
  ];

  return (
    <section id="about" className="py-12 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeading 
              title="Architecting Digital Experiences."
              subtitle="Merging technical rigour with creative design to build software that scales and inspires."
            />
            <div className="space-y-4 text-base text-slate-400 leading-relaxed font-medium">
              <p>
                I'm <span className="text-white font-black">Raju Gaddam</span>, a software engineer graduated in <span className="text-blue-400 font-bold">2024</span>. My journey is defined by a relentless pursuit of coding excellence and structural integrity.
              </p>
              <p>
                Deeply immersed in the <span className="text-indigo-400 font-bold underline underline-offset-8 decoration-indigo-500/20">FastAPI & React stack</span>, I focus on performance, security, and developer experience.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-900">
                <div>
                  <h4 className="text-white font-black mb-2 uppercase tracking-widest text-[10px]">Specialization</h4>
                  <p className="text-xs font-bold text-slate-500">API Design & Flutter Mobile</p>
                </div>
                <div>
                  <h4 className="text-white font-black mb-2 uppercase tracking-widest text-[10px]">Philosophy</h4>
                  <p className="text-xs font-bold text-slate-500">Code is poetry made functional.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {values.map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="p-5 bg-slate-900/50 rounded-xl border border-white/5 shadow-2xl group transition-all duration-300"
              >
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  {/* Fixed TypeScript error by providing a generic type 'any' to React.ReactElement to allow passing the 'size' prop */}
                  {React.cloneElement(v.icon as React.ReactElement<any>, { size: 20 })}
                </div>
                <h3 className="text-base font-black text-white mb-1">{v.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;