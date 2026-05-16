'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { services } from '@/lib/data';

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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

  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      Code2: <LucideIcons.Code2 size={32} />,
      Palette: <LucideIcons.Palette size={32} />,
      Server: <LucideIcons.Server size={32} />,
      Database: <LucideIcons.Database size={32} />,
      Layout: <LucideIcons.Layout size={32} />,
      Smartphone: <LucideIcons.Smartphone size={32} />,
    };
    return icons[iconName] || <LucideIcons.Code size={32} />;
  };

  return (
    <section
      id="services"
      ref={ref}
      className="py-24 relative overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.02)', position: 'relative', zIndex: 1 }}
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
            What I <span className="text-accent-blue">Offer</span>
          </h2>
          <p className="text-accent-silver mt-4 text-lg">
            Services tailored to elevate your project
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              className="glass rounded-2xl p-8 border border-white/10 hover:border-white/20 group transition-all duration-300 cursor-pointer"
              whileHover={{ y: -5 }}
            >
              {/* Icon */}
              <motion.div
                className="mb-6 text-accent-blue"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {getIcon(service.icon)}
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-bold font-space text-accent-soft-white mb-3 group-hover:text-accent-blue transition-colors">
                {service.title}
              </h3>
              <p className="text-accent-silver leading-relaxed">
                {service.description}
              </p>

              {/* Animated border on hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-accent-blue pointer-events-none"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.3 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
