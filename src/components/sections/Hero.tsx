'use client';

import { Suspense, useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HeroScene } from '@/components/three/HeroScene';
import { scrollToSection } from '@/lib/utils';

const typewriterTexts = [
  'Full Stack Developer',
  'React Specialist',
  'Problem Solver',
  'UI/UX Focused',
];

export function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentText = typewriterTexts[textIndex];
    if (charIndex < currentText.length) {
      const timer = setTimeout(() => {
        setDisplayText((prev) => prev + currentText[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setDisplayText('');
        setCharIndex(0);
        setTextIndex((prev) => (prev + 1) % typewriterTexts.length);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [charIndex, textIndex]);

  const particlesCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = particlesCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    let width = Math.max(300, canvas.clientWidth);
    let height = Math.max(200, canvas.clientHeight);

    const isMobile = window.innerWidth < 768;
    const PARTICLE_COUNT = isMobile ? 40 : 80;
    const PARTICLE_SPEED = isMobile ? 0.2 : 0.3;
    const PARTICLE_SIZE_MIN = 0.8;
    const PARTICLE_SIZE_MAX = 1.5;
    const CONNECTION_DISTANCE = 100;
    const MOUSE_REPEL_RADIUS = 80;
    const MOUSE_REPEL_FORCE = 0.5;

    const colors = ['#3b82f6', '#8b5cf6', '#06b6d4'];

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * PARTICLE_SPEED,
      vy: (Math.random() - 0.5) * PARTICLE_SPEED,
      size: Math.random() * (PARTICLE_SIZE_MAX - PARTICLE_SIZE_MIN) + PARTICLE_SIZE_MIN,
      opacity: Math.random() * 0.4 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let mouse = { x: -9999, y: -9999 };
    let animationFrameId = 0;

    // slowly rotating rings/orbits behind the particles
    let ringAngle = 0;

    const drawRings = () => {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      ringAngle += 0.002; // SLOW rotation

      // RING 1: large horizontal orbit, blue
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ringAngle);
      ctx.scale(1, 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(canvas.width, canvas.height) * 0.4, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(59,130,246,0.20)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // RING 2: vertical orbit, purple, counter-rotate
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-ringAngle * 1.3);
      ctx.scale(0.35, 1);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(canvas.width, canvas.height) * 0.35, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(139,92,246,0.18)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // RING 3: tilted diagonal, cyan
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ringAngle * 1.8 + Math.PI / 5);
      ctx.scale(0.9, 0.28);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(canvas.width, canvas.height) * 0.28, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(6,182,212,0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // RING 4: wide flat orbit, faint blue
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-ringAngle * 0.6 + Math.PI / 3);
      ctx.scale(1, 0.18);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(canvas.width, canvas.height) * 0.48, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(59,130,246,0.10)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // TRAVELING DOTS on Ring 1 (6 dots)
      for (let i = 0; i < 6; i++) {
        const a = ringAngle + (i * Math.PI * 2) / 6;
        const r = Math.min(canvas.width, canvas.height) * 0.4;
        const dotX = cx + Math.cos(a) * r;
        const dotY = cy + Math.sin(a) * r * 0.30;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(96,165,250,0.75)';
        ctx.fill();
      }

      // TRAVELING DOTS on Ring 2 (4 dots)
      for (let i = 0; i < 4; i++) {
        const a = -ringAngle * 1.3 + (i * Math.PI * 2) / 4;
        const r = Math.min(canvas.width, canvas.height) * 0.35;
        const dotX = cx + Math.cos(a) * r * 0.35;
        const dotY = cy + Math.sin(a) * r;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(167,139,250,0.65)';
        ctx.fill();
      }

      // TRAVELING DOTS on Ring 3 (3 dots)
      for (let i = 0; i < 3; i++) {
        const a = ringAngle * 1.8 + Math.PI / 5 + (i * Math.PI * 2) / 3;
        const r = Math.min(canvas.width, canvas.height) * 0.28;
        const dotX = cx + Math.cos(a) * r * 0.9;
        const dotY = cy + Math.sin(a) * r * 0.28;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(103,232,249,0.60)';
        ctx.fill();
      }
    };

    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

    const resizeCanvas = () => {
      width = Math.max(300, canvas.clientWidth);
      height = Math.max(200, canvas.clientHeight);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const handleMouseLeave = () => {
      mouse = { x: -9999, y: -9999 };
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // draw slow rotating rings behind particles
      drawRings();

      // move and draw particles
      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // wrap edges
        if (particle.x < 0) particle.x = width;
        if (particle.x > width) particle.x = 0;
        if (particle.y < 0) particle.y = height;
        if (particle.y > height) particle.y = 0;

        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
        if (dist < MOUSE_REPEL_RADIUS) {
          const force = ((MOUSE_REPEL_RADIUS - dist) / MOUSE_REPEL_RADIUS) * MOUSE_REPEL_FORCE;
          particle.vx += (dx / dist) * force * -0.02;
          particle.vy += (dy / dist) * force * -0.02;
        }

        // clamp speeds
        particle.vx = clamp(particle.vx, -0.5, 0.5);
        particle.vy = clamp(particle.vy, -0.5, 0.5);

        const colorMap: Record<string, string> = {
          '#3b82f6': '59,130,246',
          '#8b5cf6': '139,92,246',
          '#06b6d4': '6,182,212',
        };

        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = `rgba(${colorMap[particle.color] ?? '59,130,246'}, 1)`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // draw subtle connections
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < CONNECTION_DISTANCE) {
            const lineOpacity = (1 - distance / CONNECTION_DISTANCE) * 0.15;
            ctx.strokeStyle = `rgba(59,130,246, ${lineOpacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = window.requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);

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
      id="home"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{ background: 'transparent', position: 'relative', zIndex: 1 }}
    >
      {/* Three.js Background */}
        <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 75 }}
          className="w-full h-full"
        >
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute inset-0 z-0 pointer-events-none">
        <canvas
          ref={particlesCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 2 }}
          />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Status Badge */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent-blue/10 border border-accent-blue/20">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-accent-soft-white">
              Available for Work
            </span>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <h1 className="text-7xl sm:text-8xl font-bold font-space mb-4">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="block bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent animate-gradient-shift"
            >
              ABDUL WAHAB
            </motion.span>
          </h1>
        </motion.div>

        {/* Typewriter Subheading */}
        <motion.div
          variants={itemVariants}
          className="mb-12 h-12 flex items-center justify-center"
        >
          <p className="text-2xl sm:text-3xl font-space text-accent-silver">
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="ml-1 text-accent-blue"
            >
              |
            </motion.span>
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59,130,246,0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3 bg-accent-blue text-dark-bg font-bold rounded-lg transition-all duration-300 hover:shadow-lg"
          >
            View Projects
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const link = document.createElement('a');
              link.href = '#';
              link.download = 'Abdul_Wahab_CV.pdf';
              link.click();
            }}
            className="px-8 py-3 border-2 border-accent-blue text-accent-blue rounded-lg hover:bg-accent-blue/5 font-bold transition-all duration-300"
          >
            Download CV
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,92,246,0.6)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 bg-gradient-to-r from-accent-purple to-accent-cyan text-dark-bg font-bold rounded-lg transition-all duration-300 hover:shadow-lg"
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-accent-silver font-medium"></p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-accent-blue"
            >
              <ArrowDown size={24} />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
