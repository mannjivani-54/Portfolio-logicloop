import React from 'react';
import { motion } from 'motion/react';
import { Brain, Code, Cpu, Database } from 'lucide-react';

// Import team images to ensure they are bundled by Vite
import balaImg from '../assets/bala.jpeg';
import mannImg from '../assets/mann.jpeg';

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '1+', icon: <Cpu size={20} /> },
    { label: 'Projects Completed', value: '10+', icon: <Code size={20} /> },
    { label: 'AI Models Trained', value: '5+', icon: <Brain size={20} /> },
    { label: 'Happy Clients', value: '10+', icon: <Database size={20} /> },
  ];

  const team = [
    {
      name: 'Harsh',
      role: 'AI Engineer',
      image: balaImg,
      bio: 'Expert in machine learning, NLP, and computer vision. Harsh focuses on bringing intelligence to every application.'
    },
    {
      name: 'Mann',
      role: 'Full Stack Developer',
      image: mannImg,
      bio: 'Specialist in modern web architectures. Mann ensures that every system is scalable, secure, and user-friendly.'
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">The <span className="text-gradient">Team</span> Behind Logic Loop</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            We are a collaborative duo combining deep AI expertise with high-performance full-stack development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-8 flex flex-col md:flex-row items-center gap-8"
            >
              <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover  transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                <div className="text-primary text-sm font-semibold uppercase tracking-wider mb-3">{member.role}</div>
                <p className="text-white/50 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-6">
              Our <span className="text-gradient">Philosophy</span>
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              At Logic Loop, we believe that the best software is born from the intersection of 
              cutting-edge artificial intelligence and robust engineering. We work together 
              to ensure that every project we touch is both smart and scalable.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6 hover:border-primary/30 transition-colors group"
                >
                  <div className="text-primary mb-2 group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-xs text-white/40 uppercase tracking-wider font-semibold">
                    {stat.label}
                  </div>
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
            <div className="aspect-video rounded-3xl overflow-hidden glass-card p-2">
              <img 
                src="https://picsum.photos/seed/collaboration/1200/800" 
                alt="Collaboration" 
                className="w-full h-full object-cover rounded-2xl opacity-50"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
