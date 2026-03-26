'use client';

import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Dynamically import the Spline component with SSR disabled.
// This prevents "window is not defined" or hydration errors.
const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
});

export default function SplineScene() {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <Suspense fallback={<div>Loading 3D scene...</div>}>
        <Spline scene="https://my.spline.design/robotfollowcursorforlandingpage-mA9GOakEDoNA2SNyUuGtvwT0/" />
      </Suspense>
    </div>
  );
}