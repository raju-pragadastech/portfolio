
import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, ArrowUpRight, Code2, Box, Settings, Lock, Search, Sparkles } from 'lucide-react';
import { GlowingEffect } from './ui/glowing-effect';
import { cn } from '../lib/utils';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-14 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Clean, efficient software engineering from backend architecture to frontend interfaces."
          centered
        />

        <ul className="grid grid-cols-1 grid-rows-none gap-3 md:grid-cols-12 md:grid-rows-3 lg:gap-3 xl:max-h-[26rem] xl:grid-rows-2 mt-8">
          {PROJECTS.map((project, idx) => {
            // Determine grid area based on index to mimic the demo layout
            let area = "";
            let icon = <Code2 className="h-4 w-4" />;
            
            if (idx === 0) {
              area = "md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]";
              icon = <Box className="h-4 w-4" />;
            } else if (idx === 1) {
              area = "md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]";
              icon = <Settings className="h-4 w-4" />;
            } else if (idx === 2) {
              area = "md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]";
              icon = <Lock className="h-4 w-4" />;
            } else if (idx === 3) {
              area = "md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]";
              icon = <Sparkles className="h-4 w-4" />;
            }

            return (
              <GridItem
                key={project.id}
                area={area}
                icon={icon}
                title={project.title}
                description={project.description}
                repo={project.repo}
                link={project.link}
              />
            );
          })}
          {/* Add a fifth dummy item if projects length is 4, or handle dynamically */}
          <GridItem
            area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
            icon={<Search className="h-4 w-4" />}
            title="Next Gen Scalable Solutions"
            description="Continuously exploring new technologies to build faster, more secure digital ecosystems."
            repo="https://github.com/raju-pragadastech"
          />
        </ul>
      </div>
    </section>
  );
};

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
  repo?: string;
  link?: string;
}

// Fixed TypeScript error by explicitly defining the component as React.FC to include 'key' in its allowed props.
const GridItem: React.FC<GridItemProps> = ({ area, icon, title, description, repo, link }) => {
  return (
    <motion.li 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("min-h-[11rem] list-none", area)}
    >
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border/20 p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={3}
        />
        <div className="relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-xl border-[0.75px] border-white/5 bg-slate-900/60 p-4 shadow-sm backdrop-blur-sm md:p-4 transition-colors hover:bg-slate-900/80">
          <div className="relative flex flex-1 flex-col justify-between gap-2">
            <div className="flex justify-between items-start">
              <div className="w-fit rounded-lg border-[0.75px] border-white/10 bg-slate-800 p-2 text-blue-400">
                {icon}
              </div>
              <div className="flex gap-2">
                {repo && (
                  <a href={repo} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors" title="GitHub">
                    <Github size={16} />
                  </a>
                )}
                {link && (
                  <a href={link} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors" title="Live Link">
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="pt-0.5 text-lg leading-[1.2] font-black font-sans tracking-tight md:text-xl text-white">
                {title}
              </h3>
              <p className="font-sans text-xs leading-relaxed md:text-sm text-slate-400 line-clamp-3">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.li>
  );
};

export default Projects;
