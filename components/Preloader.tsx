'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Minimum display time: 1.8s, then fade out
    const fadeTimer = setTimeout(() => setFading(true), 1800);
    const hideTimer = setTimeout(() => setVisible(false), 2500); // 1800 + 700ms fade
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      id="preloader"
      style={{
        position: 'fixed',
        top: 0, left: 0, width: '100%', height: '100%',
        background: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 99999,
        transition: 'opacity 0.7s ease, visibility 0.7s ease',
        opacity: fading ? 0 : 1,
        visibility: fading ? 'hidden' : 'visible',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      <div className="pl">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="pl__dot" />
        ))}
        <div className="pl__text">Loading…</div>
      </div>
    </div>
  );
}
