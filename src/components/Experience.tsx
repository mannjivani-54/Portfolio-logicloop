"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, Globe, Sparkles } from 'lucide-react';
import { EXPERIENCES } from '../constants';

const Experience = () => {
  return (
    <section id="experience" className="py-32 relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent font-black uppercase tracking-[0.3em] text-[10px]"
          >
            <Briefcase size={14} />
            <span>Professional Vector</span>
          </motion.div>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter">
            Work <span className="text-gradient">History</span>
          </h2>
          <p className="text-white/40 max-w-2xl text-xl font-medium leading-relaxed">
            A chronological breakdown of specialized roles and high-impact
            contributions in the tech ecosystem.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-12 md:pl-20 pb-20 last:pb-0 group"
            >
              {/* Timeline Connector */}
              <div className="absolute left-0 md:left-2 top-0 bottom-0 w-px bg-white/10 group-last:bg-gradient-to-b group-last:from-white/10 group-last:to-transparent" />

              {/* Timeline Indicator */}
              <div className="absolute left-[-8px] md:left-[-6px] top-0 w-4 h-4 rounded-full bg-dark border-2 border-white/20 group-hover:border-primary group-hover:bg-primary transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.05)] group-hover:shadow-primary/50 group-hover:scale-125 z-10" />

              <div className="glass-card p-10 hover:border-primary/30 transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Sparkles size={40} className="text-primary" />
                </div>

                <div className="flex flex-col md:flex-row md:items-start justify-between mb-10 gap-6">
                  <div className="space-y-3">
                    <h3 className="text-3xl font-black tracking-tighter text-white group-hover:text-primary transition-colors">{exp.role}</h3>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40">
                        <Globe size={14} />
                      </div>
                      <span className="text-lg font-bold text-white/60 tracking-tight">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-white/30 bg-white/5 px-4 py-2 rounded-xl border border-white/5 whitespace-nowrap self-start">
                    <Calendar size={12} className="mr-2 text-primary" />
                    {exp.period}
                  </div>
                </div>

                <ul className="space-y-4">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start text-white/50 leading-relaxed font-medium group/item hover:text-white/80 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-2 mr-4 flex-shrink-0 group-hover/item:bg-primary group-hover/item:scale-125 transition-all" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
