"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Brain, Code, Cpu, Database, Users, Sparkles, TrendingUp } from 'lucide-react';

// Team image URLs (Curated Professional Assets)
const HARSH_IMAGE = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"; // Harsh (Professional Portrait)
const MANN_IMAGE = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"; // Mann (Professional Portrait)

const About = () => {
  const stats = [
    { label: 'Excellence', value: '1+', icon: <Cpu size={20} />, color: 'text-primary' },
    { label: 'Architectures', value: '12+', icon: <Code size={20} />, color: 'text-secondary' },
    { label: 'AI Synthesis', value: '8+', icon: <Brain size={20} />, color: 'text-accent' },
    { label: 'Data Nodes', value: '15+', icon: <Database size={20} />, color: 'text-white' },
  ];

  const team = [
    {
      name: 'Harsh',
      role: 'Core AI Engineer',
      image: HARSH_IMAGE,
      bio: 'Pioneering machine learning architectures and neural synthesis. Harsh pushes the boundaries of computational intelligence.',
      tags: ['MLOps', 'Neural Nets', 'Python']
    },
    {
      name: 'Mann',
      role: 'Systems Architect',
      image: MANN_IMAGE,
      bio: 'Specializing in hyper-performance web ecosystems. Mann ensures every interface is a masterpiece of speed and soul.',
      tags: ['Next.js', 'Rust', 'Cloud Native']
    }
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24 space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary font-black uppercase tracking-[0.3em] text-[10px]"
          >
            <Users size={14} />
            <span>The Collective</span>
          </motion.div>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none">
            Architecting the <br /><span className="text-gradient">Future State</span>
          </h2>
          <p className="text-white/40 max-w-2xl text-xl font-medium leading-relaxed">
            A specialized duo bridging the gap between deep machine learning
            and ultra-responsive digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-10 group overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />

              <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 relative z-10">
                <div className="w-40 h-40 rounded-3xl overflow-hidden flex-shrink-0 border-2 border-white/5 relative group-hover:border-primary/50 transition-colors duration-500 shadow-2xl">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                </div>
                <div className="flex-grow text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-between mb-2">
                    <h3 className="text-3xl font-black tracking-tighter">{member.name}</h3>
                    <Sparkles size={18} className="text-primary hidden lg:block opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 inline-block bg-primary/10 px-3 py-1 rounded-lg">
                    {member.role}
                  </div>
                  <p className="text-white/50 text-base leading-relaxed mb-8 font-medium italic">
                    "{member.bio}"
                  </p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                    {member.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold text-white/30 border border-white/10 px-3 py-1.5 rounded-full hover:border-white/20 hover:text-white/60 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-secondary font-black tracking-[0.3em] uppercase text-[10px]">
                <TrendingUp size={14} />
                <span>Operational DNA</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight">
                Engineering with <br /><span className="text-gradient">No Compromise</span>
              </h2>
              <p className="text-white/40 text-lg leading-relaxed font-medium">
                Logic Loop isn't just a name; it's a recursive pursuit of perfection.
                We deploy intelligent systems that don't just function—they evolve.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-8 group hover:bg-white/[0.02] transition-colors relative h-40 flex flex-col justify-between overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 p-6 ${stat.color} opacity-10 group-hover:opacity-30 transition-opacity`}>
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-3xl font-black mb-1 tracking-tighter">{stat.value}</div>
                    <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-black">
                      {stat.label}
                    </div>
                  </div>
                  <div className="w-12 h-1 bg-white/5 rounded-full group-hover:bg-primary transition-colors" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden glass-card p-3 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 z-10 pointer-events-none mix-blend-overlay group-hover:opacity-100 transition-opacity duration-700" />
              <Image
                src="https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1000"
                alt="Cybernetic Logic"
                fill
                className="object-cover rounded-[1.5rem] opacity-30 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
              />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="w-1 h-32 bg-gradient-to-b from-transparent via-primary to-transparent animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
