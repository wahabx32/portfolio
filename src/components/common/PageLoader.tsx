'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 1.3 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-dark-bg"
    >
      <div className="flex flex-col items-center gap-8">
        {/* AW Monogram */}
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="text-6xl font-bold font-space"
        >
          <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
            AW
          </span>
          <span className="text-accent-blue">&lt;dev&gt;</span>
        </motion.h1>

        {/* Loading bar */}
        <div className="w-32 h-1 bg-dark-surface rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-accent-blue to-accent-purple"
          />
        </div>

        {/* Loading text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-accent-silver text-sm font-fira"
        >
          Initializing portfolio...
        </motion.p>
      </div>
    </motion.div>
  );
}
