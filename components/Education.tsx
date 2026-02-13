
import React from 'react';
import SectionHeading from './SectionHeading';
import { EDUCATION, ACHIEVEMENTS } from '../constants';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-14 bg-slate-900/50 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <SectionHeading 
              title="Education" 
              subtitle="Academic journey from foundation to graduation."
            />
            <div className="space-y-5">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative pl-12 before:absolute before:left-[19px] before:top-8 before:bottom-0 before:w-px before:bg-slate-800 last:before:hidden">
                  <div className="absolute left-0 top-0 w-10 h-10 bg-slate-950 border-2 border-blue-500 rounded-full flex items-center justify-center text-blue-400 z-10 shadow-lg">
                    <GraduationCap size={20} />
                  </div>
                  <div className="bg-slate-900 p-5 rounded-2xl shadow-2xl border border-slate-800 hover:border-blue-500/30 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                        <p className="text-blue-400 font-semibold">{edu.institution}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 rounded-full text-xs font-bold text-slate-400">
                        <Calendar size={12} /> {edu.period}
                      </span>
                    </div>
                    <ul className="space-y-3">
                      {edu.achievements.map((item, iIdx) => (
                        <li key={iIdx} className="text-slate-400 text-sm flex gap-3">
                          <span className="w-1.5 h-1.5 bg-blue-500/50 rounded-full mt-2 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading 
              title="Recognitions" 
              subtitle="Validating technical prowess through awards and certificates."
            />
            <div className="space-y-4">
              {ACHIEVEMENTS.map((ach, idx) => (
                <div key={idx} className="bg-slate-900 p-5 rounded-2xl shadow-2xl border border-slate-800 flex gap-4 hover:shadow-blue-500/5 hover:border-blue-500/30 transition-all">
                  <div className="shrink-0 w-11 h-11 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 shadow-inner">
                    <Award size={24} />
                  </div>
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-bold text-white">{ach.title}</h3>
                      <span className="text-xs font-bold text-slate-500">{ach.date}</span>
                    </div>
                    <p className="text-slate-400 font-medium text-sm mb-2">{ach.issuer}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{ach.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
