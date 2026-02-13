
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { SKILL_GROUPS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-14 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionHeading 
          title="Technical Mastery" 
          subtitle="A comprehensive overview of my expertise in backend engineering, frontend development, and mobile solutions."
          centered
        />

        <div className="grid lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="bg-slate-900/80 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/5 group hover:border-blue-500/30 transition-all"
            >
              <h3 className="text-lg font-black text-white mb-5 pb-4 border-b border-white/5 flex items-center justify-between uppercase tracking-tighter">
                {group.category}
                <span className="w-2 h-2 rounded-full bg-blue-500" />
              </h3>
              <div className="space-y-4">
                {group.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-slate-300 text-sm tracking-tight">{skill.name}</span>
                      <span className="text-[10px] font-black text-blue-400">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.4 + (sIdx * 0.05) }}
                        className="h-full bg-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {['Python', 'FastAPI', 'React', 'Flutter', 'PostgreSQL', 'Docker', 'AWS', 'TypeScript', 'Tailwind'].map((tag, i) => (
            <motion.span 
              key={tag}
              whileHover={{ y: -3, backgroundColor: '#1e293b' }}
              className="px-4 py-2 bg-slate-900 border border-white/5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
