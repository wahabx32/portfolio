'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '@/lib/data';
import VanillaTilt from 'vanilla-tilt';

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const tiltRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const currentRefs = tiltRefs.current;
    currentRefs.forEach((el) => {
      if (el) {
        VanillaTilt.init(el, {
          max: 15,
          scale: 1.02,
          speed: 400,
        });
      }
    });

    return () => {
      currentRefs.forEach((el) => {
        if (el && (el as any).vanillaTilt) {
          (el as any).vanillaTilt.destroy();
        }
      });
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: 'transparent', position: 'relative', zIndex: 1 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold font-space text-accent-soft-white">
            What I&apos;ve <span className="text-accent-blue">Built</span> 🚀
          </h2>
          <p className="text-accent-silver mt-4 text-lg">
            Projects that showcase my skills and passion
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              ref={(el) => {
                tiltRefs.current[index] = el;
              }}
              variants={cardVariants}
              className="glass rounded-2xl border border-white/10 hover:border-white/20 overflow-hidden group transition-all duration-300"
            >
              {/* Animated background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-all duration-300`}
              />

              <div className="relative z-10 p-8 sm:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                  {/* Project Image/Mock Browser */}
                  <motion.div
                    className={`lg:col-span-1 bg-gradient-to-br ${project.gradient} rounded-xl p-4 h-64 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-center">
                      <div className="text-4xl font-bold font-space text-accent-soft-white/40">
                        {project.id}
                      </div>
                      <p className="text-accent-silver text-sm mt-2 font-fira">
                        {project.title}
                      </p>
                    </div>
                  </motion.div>

                  {/* Project Info */}
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold font-space text-accent-soft-white mb-3 group-hover:text-accent-blue transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-accent-silver leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <motion.span
                          key={tag}
                          className="px-3 py-1.5 bg-accent-blue/10 border border-accent-blue/30 rounded-full text-accent-blue text-xs font-medium hover:bg-accent-blue/20 transition-all cursor-pointer"
                          whileHover={{ scale: 1.05 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 bg-accent-blue/10 hover:bg-accent-blue/20 border border-accent-blue/30 rounded-lg text-accent-blue transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github size={18} />
                        <span className="text-sm font-medium">GitHub</span>
                      </motion.a>

                      <motion.a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 bg-accent-purple/10 hover:bg-accent-purple/20 border border-accent-purple/30 rounded-lg text-accent-purple transition-all"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={18} />
                        <span className="text-sm font-medium">Live Demo</span>
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-16"
        >
          <motion.a
            href="https://github.com/wahabx32"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59,130,246,0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-accent-blue text-accent-blue rounded-lg font-bold hover:bg-accent-blue/10 transition-all"
          >
            <Github size={20} />
            View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
