"use client";

import { useEffect, useRef } from "react";
import { skillGroups } from "@/lib/data";

const tags = skillGroups.flatMap((g, gi) => g.items.map((name) => ({ name, gi })));

export default function SkillSphere() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".tag"));
    const n = items.length;
    const pts = items.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / n);
      const theta = Math.sqrt(n * Math.PI) * phi;
      return [Math.cos(theta) * Math.sin(phi), Math.sin(theta) * Math.sin(phi), Math.cos(phi)];
    });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ax = 0.003;
    let ay = 0.004;
    let rotX = 0;
    let rotY = 0;
    let dragging = false;
    let lx = 0;
    let ly = 0;
    let hovering = false;
    let raf = 0;
    let inView = true;

    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
    io.observe(el);

    const render = () => {
      raf = requestAnimationFrame(render);
      if (!inView) return;
      if (!dragging && !reduce) {
        rotX += ax;
        rotY += ay;
        ax += ((hovering ? 0 : 0.0015) - ax) * 0.02;
        ay += ((hovering ? 0 : 0.003) - ay) * 0.02;
      }
      const R = el.clientWidth * 0.38;
      const cx = Math.cos(rotX), sx = Math.sin(rotX), cy = Math.cos(rotY), sy = Math.sin(rotY);
      for (let i = 0; i < n; i++) {
        const [x0, y0, z0] = pts[i];
        const y1 = y0 * cx - z0 * sx;
        const z1 = y0 * sx + z0 * cx;
        const x2 = x0 * cy + z1 * sy;
        const z2 = -x0 * sy + z1 * cy;
        const s = (z2 + 2) / 3;
        const it = items[i];
        it.style.transform = `translate(-50%,-50%) translate3d(${x2 * R}px,${y1 * R}px,0) scale(${0.55 + s * 0.6})`;
        it.style.opacity = String(0.2 + s * 0.8);
        it.style.zIndex = String(Math.round(s * 100));
      }
    };
    render();

    const down = (e: PointerEvent) => {
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      lx = e.clientX;
      ly = e.clientY;
      ay = dx * 0.0035;
      ax = -dy * 0.0035;
      rotX += ax;
      rotY += ay;
    };
    const up = () => (dragging = false);
    const enter = () => (hovering = true);
    const leave = () => (hovering = false);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="sphere" ref={wrap} data-cursor="Drag">
      {tags.map((t) => (
        <span key={t.name} className={`tag g${t.gi}`}>
          {t.name}
        </span>
      ))}
    </div>
  );
}
