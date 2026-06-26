'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export function NeuralNetworkOverlay() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [pointerPosition, setPointerPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setPointerPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0"
      >
        <svg ref={svgRef} className="h-full w-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <linearGradient id="neuralGradient" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          <path d="M120 130C240 200 400 120 520 190C660 260 720 120 840 190C940 250 1060 190 1120 120" stroke="url(#neuralGradient)" strokeWidth="2.5" fill="none" />
          <circle cx={Math.max(80, Math.min(1120, pointerPosition.x * 1.1))} cy={Math.max(80, Math.min(720, pointerPosition.y * 0.85))} r="12" fill="#06b6d4" opacity="0.75" />
          {/* Platform label removed to avoid rendering network platform info */}
        </svg>
      </motion.div>
    </div>
  );
}
