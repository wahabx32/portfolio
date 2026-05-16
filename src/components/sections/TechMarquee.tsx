'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const techs = [
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextjs' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'Python', icon: 'python' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'SQL', icon: 'mysql' },
  { name: 'Tailwind', icon: 'tailwindcss' },
  { name: 'Bootstrap', icon: 'bootstrap' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'HTML5', icon: 'html5' },
  { name: 'CSS3', icon: 'css3' },
  { name: 'GitHub', icon: 'github' },
];

export function TechMarquee() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const marqueeVariants = {
    animate: {
      x: [0, -1200],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: 'loop' as const,
          duration: 30,
          ease: 'linear',
        },
      },
    },
  };

  return (
    <section className="py-16 sm:py-24 border-y border-white/5 overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)', position: 'relative', zIndex: 1 }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-accent-silver text-lg font-space mb-12">
          Technologies I Work With
        </h3>

        {/* Marquee Container */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-8 sm:gap-12"
            variants={marqueeVariants}
            animate="animate"
          >
            {[...techs, ...techs].map((tech, index) => (
              <motion.div
                key={`${tech.name}-${index}`}
                onMouseEnter={() => setHoveredTech(tech.name)}
                onMouseLeave={() => setHoveredTech(null)}
                className="flex flex-col items-center gap-3 flex-shrink-0 cursor-pointer"
                whileHover={{ scale: 1.1 }}
              >
                <motion.div
                  className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
                  animate={
                    hoveredTech === tech.name
                      ? { scale: 1.2, filter: 'drop-shadow(0 0 20px rgba(59,130,246,0.8))' }
                      : { scale: 1, filter: 'drop-shadow(0 0 0px)' }
                  }
                  transition={{ duration: 0.3 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.icon}/${tech.icon}-original.svg`}
                    alt={tech.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      // eslint-disable-next-line @next/next/no-img-element
                      e.currentTarget.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.icon}/${tech.icon}-plain.svg`;
                    }}
                  />
                </motion.div>
                {hoveredTech === tech.name && (
                  <motion.span
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-accent-blue font-medium whitespace-nowrap"
                  >
                    {tech.name}
                  </motion.span>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
