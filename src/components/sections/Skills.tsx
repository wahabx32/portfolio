'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills } from '@/lib/data';
import VanillaTilt from 'vanilla-tilt';

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const tiltRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const currentRefs = tiltRefs.current;
    currentRefs.forEach((el) => {
      if (el) {
        VanillaTilt.init(el, {
          max: 25,
          scale: 1.05,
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
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const SkillCard = ({
    title,
    skillsList,
    color,
    index,
  }: {
    title: string;
    skillsList: Array<{ name: string; icon: string }>;
    color: string;
    index: number;
  }) => (
    <motion.div
      ref={(el) => {
        tiltRefs.current[index] = el;
      }}
      variants={cardVariants}
      className={`glass p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all cursor-pointer group`}
    >
      {/* Animated background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 rounded-2xl transition-all duration-300 -z-10`}
      />

      <h3 className="text-2xl font-bold font-space text-accent-soft-white mb-6">
        {title}
      </h3>

      <div className="space-y-3">
        {skillsList.map((skill) => (
          <motion.div
            key={skill.name}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-all"
            whileHover={{ x: 5 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}/${skill.icon}-original.svg`}
              alt={skill.name}
              className="w-6 h-6"
              onError={(e) => {
                // eslint-disable-next-line @next/next/no-img-element
                e.currentTarget.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}/${skill.icon}-plain.svg`;
              }}
            />
            <span className="text-accent-silver group-hover:text-accent-blue transition-colors">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.02)', position: 'relative', zIndex: 1 }}
    >
      {/* Animated hexagon grid background */}
      <div className="absolute inset-0 opacity-5 -z-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="hexagon-pattern"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="10" cy="10" r="1" fill="#3b82f6" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#hexagon-pattern)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold font-space text-accent-soft-white">
            My <span className="text-accent-blue">Arsenal</span> 🛡️
          </h2>
          <p className="text-accent-silver mt-4 text-lg">
            Technologies and tools I master
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <SkillCard
            title="Frontend"
            skillsList={skills.frontend}
            color="from-blue-500 to-cyan-500"
            index={0}
          />
          <SkillCard
            title="Backend"
            skillsList={skills.backend}
            color="from-purple-500 to-pink-500"
            index={1}
          />
          <SkillCard
            title="Database"
            skillsList={skills.database}
            color="from-cyan-500 to-blue-500"
            index={2}
          />
        </motion.div>

        {/* Skill Icons Marquee */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-6"
            animate={{ x: [0, -1000] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...skills.frontend, ...skills.backend, ...skills.database].map(
              (skill, index) => (
                <motion.div
                  key={`${skill.name}-${index}`}
                  className="flex-shrink-0"
                  whileHover={{ scale: 1.2 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}/${skill.icon}-original.svg`}
                    alt={skill.name}
                    className="w-12 h-12 opacity-60 hover:opacity-100 transition-opacity"
                    onError={(e) => {
                      // eslint-disable-next-line @next/next/no-img-element
                      e.currentTarget.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}/${skill.icon}-plain.svg`;
                    }}
                  />
                </motion.div>
              )
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
