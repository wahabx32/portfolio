'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const terminalCommands = [
  {
    input: 'whoami',
    output: 'Abdul Wahab — Full Stack Developer based in Pakistan',
  },
  {
    input: 'skills --list',
    output:
      'React • Next.js • Node.js • Python • MongoDB • SQL • Tailwind CSS • Bootstrap',
  },
  {
    input: 'projects --recent',
    output:
      '→ E-Commerce App | SaaS Dashboard | Stone Paper Scissors Game',
  },
  {
    input: 'contact --methods',
    output:
      '📧 Email: iamwahabbahi1@gmail.com | 📱 Phone: 03077013185 | 🐙 GitHub: github.com/wahabx32',
  },
  {
    input: 'status',
    output: '✅ Available for new opportunities',
  },
];

export function Terminal() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isInView) return;

    let currentLine = 0;
    const timer = setInterval(() => {
      if (currentLine < terminalCommands.length * 2) {
        setVisibleLines(currentLine + 1);
        currentLine++;

        // Auto-scroll to bottom
        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
        }
      } else {
        clearInterval(timer);
      }
    }, 600);

    return () => clearInterval(timer);
  }, [isInView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { delay: 0.2, duration: 0.6 },
    },
  };

  return (
    <section
      id="terminal"
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: 'transparent', position: 'relative', zIndex: 1 }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold font-space text-accent-soft-white">
            <span className="text-accent-cyan">$ </span>
            <span className="text-accent-blue">whoami</span>
          </h2>
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="glass rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
        >
          {/* Terminal Header */}
          <div className="bg-dark-surface/80 px-4 py-3 flex items-center gap-2 border-b border-white/5">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-accent-silver text-xs ml-4 font-fira">
              abdul-wahab.dev
            </span>
          </div>

          {/* Terminal Content */}
          <div
            ref={terminalRef}
            className="px-6 py-8 font-fira text-sm h-96 overflow-y-auto bg-dark-bg/90"
          >
            <div className="space-y-4">
              {terminalCommands.map((cmd, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={
                    visibleLines > index * 2
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: -10 }
                  }
                  transition={{ duration: 0.3 }}
                >
                  {/* Input Line */}
                  <div className="text-accent-cyan">
                    $ <span className="text-accent-blue">{cmd.input}</span>
                  </div>

                  {/* Output Line */}
                  {visibleLines > index * 2 + 1 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-accent-soft-white ml-4 mt-1"
                    >
                      {cmd.output}
                    </motion.div>
                  )}
                </motion.div>
              ))}

              {/* Blinking Cursor */}
              {visibleLines >= terminalCommands.length * 2 && (
                <motion.div
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-accent-cyan"
                >
                  $ <span>|</span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-accent-silver">
            Ready to see more? Let&apos;s build something amazing together.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
