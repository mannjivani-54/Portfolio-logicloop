import React from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socials = [
    { name: 'Github', icon: <Github size={18} />, href: '#' },
    { name: 'Linkedin', icon: <Linkedin size={18} />, href: '#' },
    { name: 'Twitter', icon: <Twitter size={18} />, href: '#' },
    { name: 'Mail', icon: <Mail size={18} />, href: 'mailto:contact@logicloop.ai' },
  ];

  return (
    <footer className="py-20 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2 space-y-8">
            <div className="text-3xl font-black tracking-tighter flex items-center gap-1 group cursor-default">
              <span className="text-white">LOGIC</span>
              <span className="text-primary group-hover:rotate-12 transition-transform duration-500">LOOP</span>
            </div>
            <p className="text-white/40 text-lg font-medium max-w-sm leading-relaxed">
              Synthesizing intelligence into digital reality.
              Engineering for the next state of the internet.
            </p>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Navigation</h4>
            <ul className="space-y-4">
              {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map(item => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-sm font-bold text-white/40 hover:text-white transition-colors flex items-center group/link">
                    {item}
                    <ArrowUpRight size={14} className="ml-1 opacity-0 -translate-y-1 group-hover/link:opacity-100 group-hover/link:translate-y-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Connect</h4>
            <div className="flex flex-wrap gap-4">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
                  aria-label={social.name}
                >
                  <div className="group-hover:scale-110 transition-transform">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs font-black uppercase tracking-[0.2em] text-white/20">
            © {currentYear} <span className="text-white/40">Logic Loop</span>. All Protocol Reserved.
          </div>

          <div className="flex items-center space-x-10">
            <a href="#" className="text-xs font-black uppercase tracking-[0.2em] text-white/20 hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="text-xs font-black uppercase tracking-[0.2em] text-white/20 hover:text-white/60 transition-colors">Legal</a>
          </div>
        </div>
      </div>

      {/* Absolute Bottom Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent blur-sm" />
    </footer>
  );
};

export default Footer;
