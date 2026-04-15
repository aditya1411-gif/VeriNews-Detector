import React, { useRef, useEffect } from 'react';

const InteractiveAiDetector = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    const mouse = { x: null, y: null, radius: 80 };

    const init = () => {
      canvas.width = containerRef.current.offsetWidth;
      canvas.height = containerRef.current.offsetHeight;
      particles = [];

      // Create a grid of particles
      const gap = 8; 
      for (let y = 0; y < canvas.height; y += gap) {
        for (let x = 0; x < canvas.width; x += gap) {
          particles.push({
            x: x,
            y: y,
            baseX: x,
            baseY: y,
            size: 1.5,
            density: (Math.random() * 30) + 1,
          });
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        
        // Calculate distance between mouse and particle
        let dx = 0;
        let dy = 0;
        let distance = 1000;
        if (mouse.x !== null && mouse.y !== null) {
          dx = mouse.x - p.x;
          dy = mouse.y - p.y;
          distance = Math.sqrt(dx * dx + dy * dy);
        }

        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        let maxDistance = mouse.radius;
        let force = (maxDistance - distance) / maxDistance;
        let directionX = forceDirectionX * force * p.density;
        let directionY = forceDirectionY * force * p.density;

        if (distance < mouse.radius) {
          p.x -= directionX;
          p.y -= directionY;
        } else {
          // Return to original position
          if (p.x !== p.baseX) {
            let dxOriginal = p.x - p.baseX;
            p.x -= dxOriginal / 10;
          }
          if (p.y !== p.baseY) {
            let dyOriginal = p.y - p.baseY;
            p.y -= dyOriginal / 10;
          }
        }

        // Draw the dot
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', init);
    init();
    animate();

    return () => {
      window.removeEventListener('resize', init);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[60vh] min-h-[400px] bg-black overflow-hidden flex items-center justify-center group"
    >
      {/* Interaction Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10"
      />

      {/* Text Layer */}
      <div className="relative z-0 pointer-events-none text-center select-none">
        <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter opacity-90 mix-blend-difference">
          AI NEWS<br />
          <span className="text-gray-400">DETECTOR</span>
        </h1>
        <p className="text-xs md:text-sm text-gray-500 mt-6 tracking-[0.5em] uppercase">
          Scanning Network... Interaction Active
        </p>
      </div>

      {/* Retro Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] z-20" />
    </div>
  );
};

export default InteractiveAiDetector;
