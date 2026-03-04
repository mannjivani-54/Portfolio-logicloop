"use client";

import React from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { Layers, Sparkles } from 'lucide-react';

const TechStack = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full text-secondary font-black uppercase tracking-[0.3em] text-[10px]"
          >
            <Layers size={14} />
            <span>Capability Matrix</span>
          </motion.div>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter">
            Execution <span className="text-gradient">Stack</span>
          </h2>
          <p className="text-white/40 max-w-2xl text-xl font-medium leading-relaxed">
            Engineered with the most advanced technical foundations to ensure
            unrivaled intelligence, speed, and cross-platform resilience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="glass-card p-10 group hover:border-primary/30 transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-black tracking-tighter uppercase whitespace-nowrap">
                  {cat}
                </h3>
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-primary transition-colors">
                  <Sparkles size={16} />
                </div>
              </div>

              <div className="space-y-8">
                {SKILLS.filter(s => s.category === cat).map((skill) => (
                  <div key={skill.name} className="group/skill">
                    <div className="flex justify-between items-end mb-3">
                      <span className="text-sm font-black text-white/60 tracking-tight group-hover/skill:text-white transition-colors uppercase">{skill.name}</span>
                      <span className="text-[10px] font-black text-primary/40 group-hover/skill:text-primary transition-colors">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full shadow-[0_0_10px_rgba(139,92,246,0.3)]"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Tech Sync */}
        <div className="mt-32 pt-20 border-t border-white/5">
          <div className="flex flex-wrap justify-center items-center gap-y-12 gap-x-16 md:gap-x-24">
            {['Python', 'TensorFlow', 'React', 'Next.js', 'PyTorch', 'Node.js', 'PostgreSQL', 'Kubernetes'].map((logo, i) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-4 group cursor-default"
              >
                <span className="text-2xl md:text-3xl font-black tracking-tighter text-white/10 group-hover:text-white/60 group-hover:scale-110 transition-all duration-500">
                  {logo}
                </span>
                <div className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
