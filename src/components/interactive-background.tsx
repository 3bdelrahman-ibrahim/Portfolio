'use client';

import { useEffect, useRef } from 'react';

export function InteractiveBackground() {
  const backdrop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = backdrop.current;
    if (!element) return;

    const interactive = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let x = 0;
    let y = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      element.removeAttribute('data-active');
      element.style.removeProperty('--parallax-x');
      element.style.removeProperty('--parallax-y');
    };

    const move = (event: PointerEvent) => {
      if (!interactive.matches || event.pointerType === 'touch') return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        element.style.setProperty('--pointer-x', `${x}px`);
        element.style.setProperty('--pointer-y', `${y}px`);
        element.style.setProperty('--parallax-x', `${(x / window.innerWidth - 0.5) * 48}px`);
        element.style.setProperty('--parallax-y', `${(y / window.innerHeight - 0.5) * 48}px`);
        element.setAttribute('data-active', 'true');
        frame = 0;
      });
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', reset);
    window.addEventListener('resize', reset);
    document.documentElement.addEventListener('pointerleave', reset);
    interactive.addEventListener('change', reset);

    return () => {
      reset();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', reset);
      window.removeEventListener('resize', reset);
      document.documentElement.removeEventListener('pointerleave', reset);
      interactive.removeEventListener('change', reset);
    };
  }, []);

  return <div ref={backdrop} className="backdrop no-print" aria-hidden="true"><i/><i/><i/><span className="pointer-glow"/></div>;
}
