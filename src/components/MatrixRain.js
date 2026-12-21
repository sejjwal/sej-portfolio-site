"use client";
import { useEffect, useRef } from "react";

export default function MatrixRain() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    const glyphs = "01{}[]<>/\\$#%&*+=".split("");
    const size = 16;
    let drops = [], raf, last = 0;
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; drops = Array.from({ length: Math.ceil(canvas.width / size) }, () => Math.random() * -50); };
    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 125 || document.hidden) return;
      last = t;
      ctx.fillStyle = "rgba(7,10,8,0.12)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#9dff62"; ctx.font = `${size}px monospace`;
      drops.forEach((y, i) => { ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], i * size, y * size); drops[i] = y * size > canvas.height && Math.random() > 0.975 ? 0 : y + 1; });
    };
    resize(); addEventListener("resize", resize); raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="matrix" aria-hidden="true" />;
}
