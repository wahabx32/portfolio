'use client';

export function GlobalBackground() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Base gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 15% 20%, rgba(59,130,246,0.12) 0%, transparent 55%),
            radial-gradient(ellipse at 85% 10%, rgba(139,92,246,0.10) 0%, transparent 55%),
            radial-gradient(ellipse at 50% 50%, rgba(59,130,246,0.05) 0%, transparent 60%),
            radial-gradient(ellipse at 20% 80%, rgba(139,92,246,0.08) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(6,182,212,0.06) 0%, transparent 50%),
            #050505
          `,
        }}
      />

      {/* Animated floating orbs - spread across full page */}

      {/* Orb 1 - top left */}
      <div
        style={{
          position: 'absolute',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          top: '-200px',
          left: '-200px',
          background: 'rgba(59,130,246,0.10)',
          filter: 'blur(100px)',
          animation: 'float1 10s ease-in-out infinite',
          willChange: 'transform',
        }}
      />

      {/* Orb 2 - top right */}
      <div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          top: '5%',
          right: '-150px',
          background: 'rgba(139,92,246,0.09)',
          filter: 'blur(100px)',
          animation: 'float2 12s ease-in-out infinite',
          willChange: 'transform',
        }}
      />

      {/* Orb 3 - middle left */}
      <div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          top: '30%',
          left: '-100px',
          background: 'rgba(59,130,246,0.07)',
          filter: 'blur(80px)',
          animation: 'float3 9s ease-in-out infinite',
          willChange: 'transform',
        }}
      />

      {/* Orb 4 - middle right */}
      <div
        style={{
          position: 'absolute',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          top: '40%',
          right: '-100px',
          background: 'rgba(139,92,246,0.08)',
          filter: 'blur(90px)',
          animation: 'float1 11s ease-in-out infinite reverse',
          willChange: 'transform',
        }}
      />

      {/* Orb 5 - lower middle */}
      <div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          top: '60%',
          left: '30%',
          background: 'rgba(6,182,212,0.06)',
          filter: 'blur(100px)',
          animation: 'float2 13s ease-in-out infinite reverse',
          willChange: 'transform',
        }}
      />

      {/* Orb 6 - bottom left */}
      <div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          bottom: '10%',
          left: '-100px',
          background: 'rgba(59,130,246,0.09)',
          filter: 'blur(80px)',
          animation: 'float3 8s ease-in-out infinite',
          willChange: 'transform',
        }}
      />

      {/* Orb 7 - bottom right */}
      <div
        style={{
          position: 'absolute',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          bottom: '5%',
          right: '-150px',
          background: 'rgba(139,92,246,0.10)',
          filter: 'blur(90px)',
          animation: 'float1 14s ease-in-out infinite',
          willChange: 'transform',
        }}
      />

      {/* Full page animated grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          animation: 'gridMove 10s linear infinite',
        }}
      />

      {/* Noise grain texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.025,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          animation: 'grain 0.4s steps(1) infinite',
        }}
      />
    </div>
  );
}
