'use client';

import { useEffect, useState } from 'react';

export function useCounter(target: number, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const startTime = performance.now();
    const step = (current: number) => {
      const progress = Math.min((current - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    requestAnimationFrame(step);
  }, [target, duration]);

  return count;
}
