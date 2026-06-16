import { useEffect, useRef } from 'react';

export function ParticleWave({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    canvas.width  = canvas.offsetWidth  || 200;
    canvas.height = canvas.offsetHeight || 200;
    const ctx = canvas.getContext('2d');
    let t = 0, id;
    const draw = () => {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      const cols = 22, rows = 8;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const px   = (i / (cols - 1)) * W;
          const wave = Math.sin((i / cols) * Math.PI * 2.8 - t) * H * 0.22;
          const py   = H * 0.44 + wave + (j - rows / 2) * H * 0.088;
          const dist = Math.abs(i / (cols - 1) - 0.5) * 2;
          const al   = Math.max(0, 1 - dist * 1.05) * 0.88;
          if (al > 0.04) {
            ctx.beginPath();
            ctx.arc(px, py, (1 - dist * 0.35) * 2.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,95,0,${al})`;
            ctx.fill();
          }
        }
      }
      t += 0.028;
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(id);
  }, []);
  return <canvas ref={ref} className={`full-canvas ${className}`} />;
}
