
import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, centered = false }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-10 ${centered ? 'text-center' : ''}`}
    >
      <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg text-slate-400 leading-relaxed max-w-2xl font-medium ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
      <div className={`h-1.5 w-20 bg-blue-600 rounded-full mt-5 shadow-[0_0_20px_rgba(37,99,235,0.4)] ${centered ? 'mx-auto' : ''}`} />
    </motion.div>
  );
};

export default SectionHeading;
