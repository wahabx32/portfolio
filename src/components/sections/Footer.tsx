'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { scrollToSection } from '@/lib/utils';

export function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const links = [
    { label: 'Home', href: 'home' },
    { label: 'About', href: 'about' },
    { label: 'Projects', href: 'projects' },
    { label: 'Contact', href: 'contact' },
  ];

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/wahabx32',
      label: 'GitHub',
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/wahabdev',
      label: 'LinkedIn',
    },
    {
      icon: Mail,
      href: 'mailto:iamwahabbahi1@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <footer className="relative border-t border-white/5" style={{ background: 'transparent', position: 'relative', zIndex: 1 }}>
      {/* Thin gradient line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue to-transparent"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="flex flex-col items-center justify-center gap-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Logo */}
          <Link
            href="#"
            onClick={() => scrollToTop()}
            className="text-3xl font-bold font-space"
          >
            <span className="bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
              &lt;AbdulWahab /&gt;
            </span>
          </Link>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-8">
            {links.map((link) => (
              <motion.button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-accent-silver hover:text-accent-blue transition-colors font-medium text-sm"
                whileHover={{ scale: 1.05 }}
              >
                {link.label}
              </motion.button>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full glass border border-white/10 text-accent-blue hover:border-white/20 transition-all"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 15px rgba(59,130,246,0.5)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={20} />
                </motion.a>
              );
            })}
          </div>

          {/* Copyright */}
          <motion.p
            className="text-accent-silver text-sm text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Designed & Built with <span className="text-red-500">❤️</span> by Abdul Wahab © 2025
          </motion.p>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center text-accent-blue hover:border-white/20 transition-all z-40"
        initial={{ opacity: 0, scale: 0 }}
        animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
        whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(59,130,246,0.5)' }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowUp size={20} />
        </motion.div>
      </motion.button>
    </footer>
  );
}
