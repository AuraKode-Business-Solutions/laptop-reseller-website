'use client';

import { useEffect, useState } from 'react';

export type ViewportMode = 'mobile' | 'tablet' | 'desktop';

export function useViewportMode(): ViewportMode {
  const [mode, setMode] = useState<ViewportMode>('desktop');

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setMode('mobile');
      } else if (w < 1280) {
        setMode('tablet');
      } else {
        setMode('desktop');
      }
    };

    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);

  return mode;
}
