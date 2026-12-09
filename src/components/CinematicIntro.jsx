import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Full-screen dark-to-light cinematic intro with particle canvas,
 * geometric emblem, progressive reveal, Skip Intro control, and
 * reduced-motion immediate bypass.
 */
export default function CinematicIntro({ visible, onComplete }) {
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1850;
    let rafId = 0;

    const tick = now => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 260);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKeyDown = event => {
      if (event.key === "Escape") onComplete();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, onComplete]);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.5 + 0.2
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle =
          idx % 3 === 0
            ? `rgba(82, 133, 255, ${p.alpha})`
            : idx % 3 === 1
            ? `rgba(166, 152, 248, ${p.alpha})`
            : `rgba(244, 241, 234, ${p.alpha * 0.65})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-curtain"
          role="dialog"
          aria-label="Portfolio Introduction"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] }
          }}
        >
          <canvas ref={canvasRef} className="intro-canvas" aria-hidden="true" />

          <button
            type="button"
            className="intro-skip"
            onClick={onComplete}
            data-cursor="SKIP"
          >
            Skip Intro ↵
          </button>

          <motion.div
            className="intro-center"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="intro-emblem" aria-hidden="true">
              <div className="emblem-ring" />
              <div className="emblem-ring ring-two" />
              <div className="emblem-prism">
                <span>VP</span>
              </div>
            </div>

            <p className="intro-kicker">COIMBATORE · SOFTWARE &amp; ANALYTICS</p>
            <h1 className="intro-title">VISHNU PRIYA</h1>
            <p className="intro-subtitle">
              Entering the workspace of code, data, and intelligent systems
            </p>

            <div className="intro-progress-wrap" aria-live="polite">
              <div className="intro-progress-track">
                <div
                  className="intro-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="intro-percent">{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
