// components/Lordicon.tsx
'use client';

import React from "react";

interface LordiconProps {
  src: string;
  trigger?: 'hover' | 'click' | 'loop' | 'morph';
  colors?: string;
  size?: number;
  delay?: string;
  state?: 'in' | 'out' | 'morph';
  target?: string;
  className?: string;
}

export default function Lordicon({
  src,
  trigger = 'hover',
  colors,
  size = 250,
  delay,
  state,
  target,
  className = '',
}: LordiconProps) {
  // Use a simple approach without TypeScript errors
  return React.createElement('lord-icon', {
    src,
    trigger,
    colors,
    style: { width: size, height: size },
    delay,
    state,
    target,
    className,
  });
}