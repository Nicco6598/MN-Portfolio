"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // Only on pointer devices (mouse)
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: coarse)");
    if (mq.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsHidden(false);
    };

    const onMouseLeave = () => setIsHidden(true);
    const onMouseEnter = () => setIsHidden(false);

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const closest = target.closest(
        "a, button, [role=button], input, textarea, select, [data-cursor]"
      ) as HTMLElement | null;

      if (closest) {
        setIsPointer(true);
        const cursorLabel = closest.getAttribute("data-cursor");
        setLabel(cursorLabel || null);
      } else {
        setIsPointer(false);
        setLabel(null);
      }
    };

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function animate() {
      ringX = lerp(ringX, mouseX, 0.12);
      ringY = lerp(ringY, mouseY, 0.12);

      if (dot) {
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      }
      if (ring) {
        ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mouseenter", onMouseEnter);
    window.addEventListener("mouseover", onMouseOver, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mouseenter", onMouseEnter);
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  return (
    <>
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          opacity: isHidden ? 0 : 1,
          transition: "opacity 0.2s",
          willChange: "transform",
        }}
        aria-hidden="true"
      >
        <div
          style={{
            width: isPointer ? "6px" : "5px",
            height: isPointer ? "6px" : "5px",
            borderRadius: "50%",
            background: isPointer ? "#00FFEA" : "#F0F4F8",
            transition: "width 0.2s, height 0.2s, background 0.2s",
          }}
        />
      </div>

      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9997] pointer-events-none flex items-center justify-center"
        style={{
          opacity: isHidden ? 0 : 1,
          transition: "opacity 0.2s, width 0.25s, height 0.25s",
          willChange: "transform",
          width: isPointer ? (label ? "80px" : "32px") : "24px",
          height: isPointer ? (label ? "32px" : "32px") : "24px",
          borderRadius: label ? "6px" : "50%",
          border: isPointer ? "1px solid #00FFEA" : "1px solid rgba(240,244,248,0.3)",
        }}
      >
        {label && (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              letterSpacing: "0.1em",
              color: "#00FFEA",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </span>
        )}
      </div>
    </>
  );
}
