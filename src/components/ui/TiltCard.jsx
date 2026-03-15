import { useMemo, useRef } from "react";

// Lightweight “3D tilt” using CSS transforms (no heavy deps).
export function TiltCard({
  children,
  className = "",
  tiltMax = 10,
  glare = true
}) {
  const ref = useRef(null);
  const glareRef = useRef(null);

  const style = useMemo(
    () => ({
      transformStyle: "preserve-3d",
      willChange: "transform"
    }),
    []
  );

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rx = ((y / rect.height) * 2 - 1) * -tiltMax;
    const ry = ((x / rect.width) * 2 - 1) * tiltMax;

    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(
      2
    )}deg) rotateY(${ry.toFixed(2)}deg) translateZ(0)`;

    if (glare && glareRef.current) {
      const gx = (x / rect.width) * 100;
      const gy = (y / rect.height) * 100;
      glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(56,189,248,0.22), transparent 55%)`;
      glareRef.current.style.opacity = "1";
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    if (glare && glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={style}
      className={`relative ${className}`}
    >
      {glare && (
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-200"
        />
      )}
      <div className="relative">{children}</div>
    </div>
  );
}

