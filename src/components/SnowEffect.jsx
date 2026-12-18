import { useEffect, useRef } from "react";

export default function SnowEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width, height;
    let animationId;

    const particles = [];

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const count = window.innerWidth < 768 ? 45 : 90;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.5 + 0.2,
        drift: Math.random() * 0.5 - 0.25,
        opacity: Math.random() * 0.4 + 0.15
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speed;
        p.x += p.drift;

        if (p.y > height) {
          p.y = -5;
          p.x = Math.random() * width;
        }

        if (p.x > width) p.x = 0;
        if (p.x < 0) p.x = width;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(190, 165, 125, ${p.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!motion.matches) animate();

    const handleMotion = () => {
      cancelAnimationFrame(animationId);
      if (!motion.matches) animate();
    };

    window.addEventListener("resize", resize);
    motion.addEventListener("change", handleMotion);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", handleMotion);
    };
  }, []);

  return <canvas ref={canvasRef} className="tiora-snow" />;
}