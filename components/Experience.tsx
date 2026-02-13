
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { EXPERIENCE } from '../constants';
import { Briefcase, CheckCircle2, Globe } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-12 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading 
          title="Startup Experience" 
          subtitle="Contributing as a key engineer at PragadasTech, delivering high-impact software solutions."
        />

        <div className="mt-[-1rem]">
          {EXPERIENCE.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="bg-slate-900/30 backdrop-blur-sm border border-white/5 rounded-2xl p-6 lg:p-8 shadow-2xl group hover:border-blue-500/20 transition-all duration-500"
            >
              <div className="flex flex-col lg:flex-row justify-between items-start gap-5 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-600/10 to-indigo-600/10 rounded-xl flex items-center justify-center text-blue-500 border border-blue-500/10 group-hover:scale-105 transition-transform duration-500">
                    <Briefcase size={26} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white tracking-tight leading-tight">{exp.role}</h3>
                    <div className="flex items-center gap-2 mt-1 text-base font-bold text-blue-400/80">
                      <Globe size={16} />
                      {exp.company}
                    </div>
                  </div>
                </div>
                <div className="px-6 py-3 bg-slate-800/50 rounded-xl border border-white/5">
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">{exp.period}</span>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                <div>
                  <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-4 pb-2 border-b border-white/5 opacity-50">Operational Context</h4>
                  <p className="text-base text-slate-400 leading-relaxed font-medium">
                    {exp.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                     {['Agile', 'Scale', 'Automation', 'FastAPI'].map(t => (
                        <span key={t} className="px-3 py-1.5 bg-slate-800/50 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-500 border border-white/5">
                          {t}
                        </span>
                     ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-4 pb-2 border-b border-white/5 opacity-50">Key Engineering Results</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((item, i) => (
                      <motion.li 
                        key={i} 
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex gap-4 items-start text-slate-400 font-semibold text-base leading-relaxed group/item"
                      >
                        <CheckCircle2 size={20} className="text-blue-500/60 shrink-0 mt-1" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
