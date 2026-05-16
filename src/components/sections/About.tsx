'use client';

import { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { stats } from '@/lib/data';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: 'transparent', position: 'relative', zIndex: 1 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left: Avatar/Illustration */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-accent-blue/30"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(59,130,246,0.3)',
                    '0 0 40px rgba(139,92,246,0.3)',
                    '0 0 20px rgba(59,130,246,0.3)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Gradient background */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-blue/10 to-accent-purple/10 flex items-center justify-center overflow-hidden">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan opacity-10"
                  style={{
                    backgroundSize: '200% 200%',
                  }}
                />

                {/* Placeholder for profile image/avatar */}
                <div className="relative z-10 text-center">
                  <div className="text-6xl font-bold font-space bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
                    AW
                  </div>
                  <p className="text-accent-silver text-sm mt-2 font-fira">Full Stack Dev</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Heading */}
            <div>
              <motion.h2
                className="text-4xl sm:text-5xl font-bold font-space mb-4 text-accent-soft-white"
                variants={itemVariants}
              >
                About <span className="text-accent-blue">Me</span>
              </motion.h2>
              <motion.div
                className="w-20 h-1 bg-gradient-to-r from-accent-blue to-accent-purple"
                variants={itemVariants}
              />
            </div>

            {/* Bio */}
            <motion.p
              variants={itemVariants}
              className="text-lg text-accent-silver leading-relaxed"
            >
              I&apos;m Abdul Wahab, a passionate Full Stack Developer who crafts scalable web applications from pixel-perfect frontends to powerful backends. I turn complex problems into elegant digital experiences.
            </motion.p>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 py-8 border-y border-white/10"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  variants={itemVariants}
                >
                  <CountUp end={parseInt(stat.label)} isInView={isInView} />
                  <p className="text-accent-silver text-sm mt-2">{stat.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Journey Timeline */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h3 className="text-lg font-bold font-space text-accent-soft-white mb-4">
                My Journey
              </h3>
              <div className="space-y-3">
                {['Learning', 'Building', 'Shipping'].map((stage: string, index) => (
                  <motion.div
                    key={stage}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.2 }}
                  >
                    <div className="w-3 h-3 rounded-full bg-accent-blue" />
                    <span className="text-accent-silver">{stage}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Status Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-3 bg-accent-blue/10 border border-accent-blue/30 rounded-lg"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-accent-soft-white font-medium">
                Currently open to: Freelance, Full-time, Remote
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function CountUp({ end, isInView }: { end: number; isInView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1.5;
    const increment = end / (duration * 60);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [end, isInView]);

  return (
    <div className="text-3xl font-bold font-space bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
      {count}{end === 100 ? '%' : '+'}
    </div>
  );
}
