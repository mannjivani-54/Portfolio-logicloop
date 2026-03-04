"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../constants';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Work <span className="text-gradient">Experience</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            My professional journey through the world of technology and artificial intelligence.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative pl-8 pb-12 border-l border-white/10 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]"></div>

              <div className="glass-card p-8 hover:border-primary/30 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <div className="flex items-center text-primary font-semibold">
                      <Briefcase size={16} className="mr-2" />
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex items-center text-white/40 text-sm bg-white/5 px-4 py-2 rounded-full">
                    <Calendar size={14} className="mr-2" />
                    {exp.period}
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start text-white/60 leading-relaxed">
                      <span className="text-primary mr-3 mt-1.5">•</span>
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
