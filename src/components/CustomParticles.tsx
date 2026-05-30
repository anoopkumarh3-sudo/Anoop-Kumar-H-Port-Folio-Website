"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  fadeSpeed: number;
}

export default function CustomParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    const maxParticles = 60;
    const colors = ["rgba(255, 107, 74, 0.4)", "rgba(255, 150, 120, 0.35)", "rgba(7, 24, 38, 0.2)"];

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const createParticle = (initBottom = false): Particle => {
      const size = Math.random() * 3 + 1;
      const x = Math.random() * canvas.width;
      const y = initBottom ? canvas.height + 10 : Math.random() * canvas.height;
      return {
        x,
        y,
        size,
        speedY: -(Math.random() * 0.8 + 0.2),
        speedX: Math.random() * 0.6 - 0.3,
        opacity: Math.random() * 0.7 + 0.1,
        fadeSpeed: Math.random() * 0.005 + 0.001,
      };
    };

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        // Update physics
        p.y += p.speedY;
        p.x += p.speedX;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 107, 74, ${p.opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(255, 107, 74, 0.5)";
        ctx.fill();

        // Respawn if out of bounds or invisible
        if (p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
          particles[idx] = createParticle(true);
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
