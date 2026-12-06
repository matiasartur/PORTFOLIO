import { useEffect } from 'react';

// Atualiza --mx / --my no box (.tile) embaixo do mouse, para a luz de hover seguir o cursor.
// Um único listener para a página inteira.
export function useSpotlight(selector = '.tile') {
  useEffect(() => {
    let frame = 0;
    const onMove = e => {
      const el = e.target.closest?.(selector);
      if (!el) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => { document.removeEventListener('pointermove', onMove); cancelAnimationFrame(frame); };
  }, [selector]);
}
