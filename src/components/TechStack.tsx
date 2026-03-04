"use client";

import React from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '../constants';

const TechStack = () => {
  const categories = Array.from(new Set(SKILLS.map(s => s.category)));

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Tech <span className="text-gradient">Stack</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            My diverse skill set allows me to build complex systems from the 
            ground up, focusing on both intelligence and scalability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {categories.map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8"
            >
              <h3 className="text-xl font-bold mb-8 flex items-center">
                <span className="w-8 h-1 bg-primary mr-3 rounded-full"></span>
                {cat}
              </h3>
              <div className="space-y-6">
                {SKILLS.filter(s => s.category === cat).map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-white/80">{skill.name}</span>
                      <span className="text-xs text-white/40">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logo Cloud */}
        <div className="mt-24 pt-12 border-t border-white/5">
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Using text placeholders since we don't have real logos */}
             {['Python', 'TensorFlow', 'PyTorch', 'React', 'Next.js', 'Node.js', 'OpenAI', 'PostgreSQL'].map(logo => (
               <span key={logo} className="text-2xl font-bold tracking-tighter">{logo}</span>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
