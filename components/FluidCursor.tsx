import React, { useEffect, useRef } from 'react';

// NEW FLOATING/LAGGING CONFIG
const springConfig = { 
  damping: 55,    // Higher damping slows down the snap
  stiffness: 180, // Lower stiffness creates a looser, wider float gap
  mass: 0.8       // Higher mass gives it a heavier, premium inertia feel
};

// 🛠️ TWEAK THESE REGULATORS AT THE TOP OF YOUR CANVAS EFFECT:
const mouseRadius = 180;        // ⬇️ Reduced from 250 so it doesn't grab nodes from so far away
const attractionStrength = 0.008; // ⬇️ Reduced from 0.02 so the pull is incredibly subtle/soft
const friction = 0.92;           // ⬇️ Reduced from 0.96 to dampen the speed faster and stop clipping

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

const FluidCursor: React.FC<{ interactive?: boolean }> = ({ interactive = true }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;

    const initParticles = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      particles = [];
      const count = Math.min(100, Math.floor((width * height) / 15000));
      for (let i = 0; i < count; i++) {
        const rx = Math.random() * width;
        const ry = Math.random() * height;
        particles.push({
          x: rx,
          y: ry,
          originX: rx,
          originY: ry,
          vx: 0,
          vy: 0,
          size: 1.5 + Math.random() * 2,
          color: Math.random() > 0.6 ? '#ff1393' : '#ffffff'
        });
      }
    };

    initParticles();

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', initParticles);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const m = mouseRef.current;

      // Draw lines between close particles first to form the neural network
      ctx.strokeStyle = 'rgba(255, 19, 147, 0.06)';
      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Update and draw particles
      particles.forEach((p) => {
        // 1. Spring force to pull back to original position (Home position anchor)
        // using the mass, damping & stiffness config
        const dx = p.originX - p.x;
        const dy = p.originY - p.y;
        
        const springForceX = (dx * springConfig.stiffness) / 10000;
        const springForceY = (dy * springConfig.stiffness) / 10000;
        
        p.vx += springForceX / springConfig.mass;
        p.vy += springForceY / springConfig.mass;

        p.vx -= (p.vx * (springConfig.damping / 300));
        p.vy -= (p.vy * (springConfig.damping / 300));

        // 2. Mouse attraction pull if within range
        if (m.x > 0 && m.y > 0) {
          const mdx = m.x - p.x;
          const mdy = m.y - p.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mDist < mouseRadius) {
            const force = (mouseRadius - mDist) / mouseRadius;
            p.vx += mdx * force * attractionStrength;
            p.vy += mdy * force * attractionStrength;
          }
        }

        // Apply the tighter friction dampener inside the animation loop
        p.vx *= friction;
        p.vy *= friction;

        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        
        // Add subtle glow around magenta particles
        if (p.color === '#ff1393') {
          ctx.shadowColor = '#ff1393';
          ctx.shadowBlur = p.size * 2;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      });

      // Clear shadow properties for performance
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', initParticles);
      cancelAnimationFrame(animationFrameId);
    };
  }, [interactive]);

  return (
    <canvas 
      ref={canvasRef}
      className="fixed inset-0 z-[1] w-full h-full pointer-events-none"
    />
  );
};

export default FluidCursor;
