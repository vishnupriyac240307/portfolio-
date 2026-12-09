import { useEffect, useRef, useState } from "react";

/**
 * Precision desktop-only cursor with contextual hover states.
 * Automatically disables on touch devices and prefers-reduced-motion.
 */
export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState({ active: false, label: "" });

  useEffect(() => {
    const checkDesktopCursor = () => {
      const isFinePointer = window.matchMedia("(pointer: fine)").matches;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const wideEnough = window.innerWidth > 1080;
      return isFinePointer && !reducedMotion && wideEnough;
    };

    if (!checkDesktopCursor()) {
      return;
    }

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let frameId = 0;

    const onResize = () => {
      const ok = checkDesktopCursor();
      setEnabled(ok);
      document.body.classList.toggle("has-custom-cursor", ok);
    };

    const onLeave = () => {
      targetX = -100;
      targetY = -100;
      setCursorState({ active: false, label: "" });
    };

    const onMove = event => {
      targetX = event.clientX;
      targetY = event.clientY;

      const interactive = event.target.closest(
        "a, button, [data-cursor], [role='button']"
      );
      if (interactive) {
        const label = interactive.getAttribute("data-cursor") || "";
        setCursorState(prev =>
          prev.active && prev.label === label ? prev : { active: true, label }
        );
      } else {
        setCursorState(prev =>
          !prev.active && prev.label === "" ? prev : { active: false, label: "" }
        );
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      frameId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("mouseleave", onLeave);
    frameId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frameId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`custom-cursor ${cursorState.active ? "is-active" : ""} ${
        cursorState.label ? "has-label" : ""
      }`}
    >
      <div className="cursor-dot" />
      <div className="cursor-ring">
        <span className="cursor-label">{cursorState.label}</span>
      </div>
    </div>
  );
}
