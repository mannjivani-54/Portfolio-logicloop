"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Send, Github, Linkedin, Twitter, CheckCircle, Loader2, MessageSquare, Zap } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setFormState('success');

      setTimeout(() => {
        setFormState('idle');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormState('idle');
      alert('Transmission failed. The system encountered an anomaly. Please re-engage later.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,oklch(70%_0.2_260_/_0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-secondary font-black tracking-widest uppercase text-[10px]">
                <Zap size={14} className="fill-secondary" />
                <span>Interlink Strategy</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter">
                Initiate <br /><span className="text-gradient">Collaboration</span>
              </h2>
              <p className="text-white/40 text-xl font-medium leading-relaxed max-w-lg">
                Engineered for excellence. We are architecting the next generation
                of intelligent systems. Let's sync your vision with our execution.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div
                whileHover={{ y: -5 }}
                className="p-8 glass-card space-y-4 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-black mb-1">Direct Sync</div>
                  <div className="text-lg font-bold text-white/80 group-hover:text-white transition-colors truncate">help.logicloop@gmail.com</div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="p-8 glass-card space-y-4 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-black mb-1">Base Ops</div>
                  <div className="text-lg font-bold text-white/80 group-hover:text-white transition-colors">Ahmedabad, IN</div>
                </div>
              </motion.div>
            </div>

            <div className="flex gap-4">
              {[
                { icon: <Github size={20} />, href: '#', label: 'Github' },
                { icon: <Linkedin size={20} />, href: '#', label: 'Linkedin' },
                { icon: <Twitter size={20} />, href: '#', label: 'Twitter' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:border-primary/50 hover:text-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-10 md:p-14 border-white/5 relative z-10 overflow-hidden">
              {/* Progress indicator for multi-field form feel */}
              <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(Object.values(formData).filter(v => v !== '').length / 4) * 100}%` }}
                  className="h-full bg-primary shadow-[0_0_15px_rgba(139,92,246,0.5)]"
                />
              </div>

              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 bg-dark/80 backdrop-blur-2xl z-20"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, rotate: [0, 10, 0] }}
                      transition={{
                        scale: { type: "spring", damping: 12, stiffness: 200, delay: 0.2 },
                        rotate: { duration: 0.5, ease: "easeInOut", delay: 0.2 }
                      }}
                      className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-8 border border-primary/30"
                    >
                      <CheckCircle size={56} />
                    </motion.div>
                    <h3 className="text-4xl font-black mb-4 tracking-tighter">Transmission Successful</h3>
                    <p className="text-white/40 text-lg font-medium max-w-xs">
                      The core has received your data fragments. Anticipate link establishment shortly.
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3 group">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 group-focus-within:text-primary transition-colors">Identity</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Cipher Name"
                        className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 font-bold text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.08] transition-all placeholder:text-white/10"
                      />
                    </div>
                  </div>
                  <div className="space-y-3 group">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 group-focus-within:text-secondary transition-colors">Data Link</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Protocol"
                      className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 font-bold text-white focus:outline-none focus:border-secondary/50 focus:bg-white/[0.08] transition-all placeholder:text-white/10"
                    />
                  </div>
                </div>

                <div className="space-y-3 group">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 group-focus-within:text-accent transition-colors">Objective</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Parameters"
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 font-bold text-white focus:outline-none focus:border-accent/50 focus:bg-white/[0.08] transition-all placeholder:text-white/10"
                  />
                </div>

                <div className="space-y-3 group">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 group-focus-within:text-white/60 transition-colors">Intelligence Brief</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe the future vision..."
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 font-bold text-white focus:outline-none focus:border-white/20 focus:bg-white/[0.08] transition-all placeholder:text-white/10 resize-none"
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  disabled={formState !== 'idle'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full py-5 flex items-center justify-center gap-4 group disabled:opacity-50 disabled:cursor-wait"
                >
                  {formState === 'loading' ? (
                    <>
                      <Loader2 size={24} className="animate-spin text-white/50" />
                      <span className="tracking-widest uppercase font-black">Syncing...</span>
                    </>
                  ) : (
                    <>
                      <span className="tracking-widest uppercase font-black">Broadcast Message</span>
                      <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500 ease-out" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>

            {/* Floating Decorative Icon */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-20 h-20 glass-card flex items-center justify-center text-accent/40 border-accent/20 z-0 opacity-50 hidden md:flex"
            >
              <MessageSquare size={32} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
