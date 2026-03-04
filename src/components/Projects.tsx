"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ExternalLink, Globe, Layout, Sparkles, Cpu, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

const Projects = () => {
  const [filter, setFilter] = useState<'All' | 'AI' | 'Web' | 'SaaS'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const filteredProjects = PROJECTS.filter(p =>
    filter === 'All' ? true : p.category === filter
  );

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

      const progress = (scrollLeft / (scrollWidth - clientWidth)) * 100;
      setScrollProgress(isNaN(progress) ? 0 : progress);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => window.removeEventListener('resize', checkScroll);
  }, [filteredProjects]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [filter]);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-[10px]">
              <Layout size={14} />
              <span>Portfolio Selection</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter">
              Featured <span className="text-gradient">Innovations</span>
            </h2>
            <p className="text-white/40 max-w-xl text-lg font-medium leading-relaxed">
              A curated selection of architecture spanning AI engineering,
              high-performance web systems, and scalable SaaS solutions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex bg-white/5 p-1.5 rounded-2xl border border-white/5 backdrop-blur-2xl"
          >
            {['All', 'AI', 'Web', 'SaaS'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${filter === cat
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20 scale-105'
                  : 'text-white/40 hover:text-white/80 hover:bg-white/5'
                  }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative group/carousel">
        {/* Navigation Buttons */}
        <div className="absolute top-1/2 -translate-y-1/2 left-8 z-30 pointer-events-none hidden lg:block">
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className={`p-5 rounded-2xl glass-card pointer-events-auto transition-all duration-500 ${canScrollLeft ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              } hover:bg-primary/20 hover:scale-110 active:scale-95 border-white/10`}
            aria-label="Scroll Left"
          >
            <ChevronLeft size={28} className="text-white" />
          </button>
        </div>

        <div className="absolute top-1/2 -translate-y-1/2 right-8 z-30 pointer-events-none hidden lg:block">
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className={`p-5 rounded-2xl glass-card pointer-events-auto transition-all duration-500 ${canScrollRight ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              } hover:bg-primary/20 hover:scale-110 active:scale-95 border-white/10`}
            aria-label="Scroll Right"
          >
            <ChevronRight size={28} className="text-white" />
          </button>
        </div>

        {/* Scrollable Area */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex overflow-x-auto gap-8 px-6 md:px-[calc((100vw-1280px)/2+24px)] pb-20 snap-x snap-mandatory scrollbar-hide no-scrollbar scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedProject(project)}
                className="flex-shrink-0 w-[85vw] md:w-[450px] snap-center group/card"
              >
                <div className="glass-card overflow-hidden h-full flex flex-col group/inner relative">
                  <div className="absolute top-4 right-4 z-20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                    <div className="bg-primary/20 backdrop-blur-md p-2 rounded-xl border border-primary/30">
                      <Sparkles size={16} className="text-primary animate-pulse" />
                    </div>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 85vw, 450px"
                      priority={i < 3}
                      className="object-cover group-hover/card:scale-110 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-60 group-hover/card:opacity-40 transition-opacity duration-500" />
                  </div>

                  <div className="p-8 flex-grow flex flex-col relative">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black mb-3 tracking-tighter group-hover/card:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-white/40 text-sm mb-8 line-clamp-2 leading-relaxed font-medium">
                      {project.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {project.tech.slice(0, 3).map((t, idx) => (
                          <div
                            key={t}
                            style={{ zIndex: 10 - idx }}
                            className="w-10 h-10 rounded-full bg-darker border border-white/10 flex items-center justify-center text-[10px] font-bold text-white/60 hover:text-white hover:border-primary/50 transition-all cursor-default"
                            title={t}
                          >
                            {t.substring(0, 2).toUpperCase()}
                          </div>
                        ))}
                        {project.tech.length > 3 && (
                          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-[10px] font-black text-primary">
                            +{project.tech.length - 3}
                          </div>
                        )}
                      </div>

                      <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover/card:bg-primary group-hover/card:border-primary transition-all duration-300">
                        <ArrowRight size={18} className="text-white/40 group-hover/card:text-white group-hover/card:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="flex-shrink-0 w-12 md:w-32" />
        </div>
      </div>

      {/* Progress Experience */}
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <div className="relative h-1 w-full bg-white/5 rounded-full">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary via-secondary to-accent"
            animate={{ width: `${scrollProgress}%` }}
            transition={{ type: 'spring', damping: 30, stiffness: 80 }}
          />
        </div>
        <div className="flex justify-between mt-6 text-[10px] uppercase tracking-[0.4em] text-white/20 font-black">
          <div className="flex items-center gap-4">
            <span className="text-primary">Genesis</span>
            <div className="w-12 h-[1px] bg-white/10" />
            <span>01</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{filteredProjects.length.toString().padStart(2, '0')}</span>
            <div className="w-12 h-[1px] bg-white/10" />
            <span className="text-secondary">Paradigm</span>
          </div>
        </div>
      </div>

      {/* Project Modal - Deep Refactoring */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 pointer-events-none">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-dark/95 backdrop-blur-2xl pointer-events-auto"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 40 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-6xl glass-card overflow-hidden max-h-[90vh] flex flex-col pointer-events-auto border-white/5"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-50 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all hover:rotate-90"
              >
                <X size={24} className="text-white/80" />
              </button>

              <div className="flex flex-col lg:flex-row h-full overflow-y-auto lg:overflow-hidden">
                <div className="lg:w-3/5 relative min-h-[300px] lg:h-full group">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-darker/60 to-transparent" />

                  <div className="absolute bottom-10 left-10 space-y-2">
                    <span className="px-4 py-2 bg-primary/20 backdrop-blur-xl border border-primary/30 rounded-full text-xs font-black uppercase tracking-widest text-primary inline-block mb-4">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black text-white leading-none">{selectedProject.title}</h2>
                  </div>
                </div>

                <div className="lg:w-2/5 p-10 md:p-16 overflow-y-auto bg-dark/40 backdrop-blur-sm flex flex-col">
                  <div className="mb-12 space-y-6">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Architecture Overview</h4>
                    <p className="text-white/60 text-xl leading-relaxed font-medium italic">
                      "{selectedProject.description}"
                    </p>
                  </div>

                  <div className="mb-12">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-6">Execution Stack</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedProject.tech.map((t: string) => (
                        <div key={t} className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors group/tech">
                          <Cpu size={16} className="text-white/20 group-hover/tech:text-secondary transition-colors" />
                          <span className="text-sm font-bold text-white/70">{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-10 border-t border-white/5 flex flex-col sm:flex-row gap-4">
                    <button className="btn-primary flex-1 flex items-center justify-center gap-3">
                      <Globe size={18} />
                      <span>Live Deployment</span>
                    </button>
                    <button className="btn-outline flex-1 flex items-center justify-center gap-3">
                      <ExternalLink size={18} />
                      <span>Case Study</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
