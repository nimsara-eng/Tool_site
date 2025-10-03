import React, { useEffect, useRef } from 'react';

const FloatingParticles = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef?.current;
    if (!canvas) return;

    const ctx = canvas?.getContext('2d');
    let mouseX = 0;
    let mouseY = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      const particles = [];
      const particleCount = Math.min(50, Math.floor(window.innerWidth / 30));

      for (let i = 0; i < particleCount; i++) {
        particles?.push({
          x: Math.random() * canvas?.width,
          y: Math.random() * canvas?.height,
          size: Math.random() * 3 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.2,
          color: Math.random() > 0.5 ? '#00d4ff' : '#8b5cf6'
        });
      }
      return particles;
    };

    const drawParticle = (particle) => {
      ctx?.save();
      ctx.globalAlpha = particle?.opacity;
      ctx.fillStyle = particle?.color;
      ctx?.beginPath();
      ctx?.arc(particle?.x, particle?.y, particle?.size, 0, Math.PI * 2);
      ctx?.fill();
      
      // Add glow effect
      ctx.shadowBlur = 10;
      ctx.shadowColor = particle?.color;
      ctx?.fill();
      ctx?.restore();
    };

    const updateParticle = (particle) => {
      // Mouse interaction
      const dx = mouseX - particle?.x;
      const dy = mouseY - particle?.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < 100) {
        const force = (100 - distance) / 100;
        particle.x -= (dx / distance) * force * 2;
        particle.y -= (dy / distance) * force * 2;
      }

      // Normal movement
      particle.x += particle?.speedX;
      particle.y += particle?.speedY;

      // Bounce off edges
      if (particle?.x < 0 || particle?.x > canvas?.width) {
        particle.speedX *= -1;
      }
      if (particle?.y < 0 || particle?.y > canvas?.height) {
        particle.speedY *= -1;
      }

      // Keep particles in bounds
      particle.x = Math.max(0, Math.min(canvas?.width, particle?.x));
      particle.y = Math.max(0, Math.min(canvas?.height, particle?.y));

      // Pulse opacity
      particle.opacity += Math.sin(Date.now() * 0.001 + particle?.x * 0.01) * 0.01;
      particle.opacity = Math.max(0.1, Math.min(0.7, particle?.opacity));
    };

    const animate = () => {
      ctx?.clearRect(0, 0, canvas?.width, canvas?.height);

      particlesRef?.current?.forEach(particle => {
        updateParticle(particle);
        drawParticle(particle);
      });

      // Draw connections
      particlesRef?.current?.forEach((particle, i) => {
        particlesRef?.current?.slice(i + 1)?.forEach(otherParticle => {
          const dx = particle?.x - otherParticle?.x;
          const dy = particle?.y - otherParticle?.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx?.save();
            ctx.globalAlpha = (150 - distance) / 150 * 0.2;
            ctx.strokeStyle = '#00d4ff';
            ctx.lineWidth = 1;
            ctx?.beginPath();
            ctx?.moveTo(particle?.x, particle?.y);
            ctx?.lineTo(otherParticle?.x, otherParticle?.y);
            ctx?.stroke();
            ctx?.restore();
          }
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      mouseX = e?.clientX;
      mouseY = e?.clientY;
    };

    const handleResize = () => {
      resizeCanvas();
      particlesRef.current = createParticles();
    };

    // Initialize
    resizeCanvas();
    particlesRef.current = createParticles();
    animate();

    // Event listeners
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationRef?.current) {
        cancelAnimationFrame(animationRef?.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};

export default FloatingParticles;