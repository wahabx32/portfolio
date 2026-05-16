'use client';

import { useEffect, useState } from 'react';
import { useMousePosition } from '@/hooks/useMousePosition';

export function CustomCursor() {
  const mousePosition = useMousePosition();
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Get all interactive elements
    const interactiveElements = document.querySelectorAll(
      'a, button, [role="button"], input, textarea, select'
    );

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <div
        className={`pointer-events-none fixed z-50 rounded-full mix-blend-screen transition-all duration-200 ${
          isHovering
            ? 'h-8 w-8 bg-purple-500/40 blur-sm'
            : 'h-3 w-3 bg-blue-400/60'
        }`}
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Outer glow ring */}
      <div
        className={`pointer-events-none fixed z-50 rounded-full border transition-all duration-200 ${
          isHovering
            ? 'h-12 w-12 border-purple-400/40'
            : 'h-6 w-6 border-blue-400/30'
        }`}
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />
    </>
  );
}
