'use client';

import { Move } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import styles from './Cursor.module.scss';

type CursorMode = 'default' | 'hover' | 'view' | 'drag';

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;

    setEnabled(true);
    document.body.classList.add(styles.hideCursor);

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { ...pos };
    let frame = 0;

    const render = () => {
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      frame = window.requestAnimationFrame(render);
    };

    const move = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };

    const handleOver = (event: Event) => {
      const targetEl = event.target as HTMLElement | null;
      if (!targetEl) return;

      if (targetEl.closest('[data-cursor="drag"]')) {
        setMode('drag');
        return;
      }

      if (targetEl.closest('[data-cursor="view"]')) {
        setMode('view');
        return;
      }

      if (targetEl.closest('a, button, [data-cursor="hover"]')) {
        setMode('hover');
        return;
      }

      setMode('default');
    };

    const handleOut = () => setMode('default');

    frame = window.requestAnimationFrame(render);
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      document.body.classList.remove(styles.hideCursor);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div ref={dotRef} className={`${styles.cursor} ${styles[mode]}`}>
      {mode === 'view' ? <span>VIEW</span> : null}
      {mode === 'drag' ? <Move size={14} /> : null}
    </div>
  );
}
