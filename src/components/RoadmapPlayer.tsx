'use client';

import { useState, useEffect, useRef } from 'react';

let PlayerComponent: React.ComponentType<{
  component: React.ComponentType;
  durationInFrames: number;
  compositionWidth: number;
  compositionHeight: number;
  fps: number;
  loop: boolean;
  autoPlay: boolean;
  controls: boolean;
  style: React.CSSProperties;
}> | null = null;

let RoadmapComp: React.ComponentType | null = null;

export default function RoadmapPlayer() {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Only load Remotion when the section is in view (lazy load for performance)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;
    Promise.all([
      import('@remotion/player').then((mod) => {
        PlayerComponent = mod.Player;
      }),
      import('../remotion/RoadmapAnimation').then((mod) => {
        RoadmapComp = mod.RoadmapComposition;
      }),
    ])
      .then(() => setLoaded(true))
      .catch(() => setError(true));
  }, [isInView]);

  if (error) return null;

  return (
    <div ref={containerRef} className="mt-8 glass-card overflow-hidden">
      <div className="p-4 sm:p-6 border-b border-dark-700/50">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-white">Roadmap Animation — Powered by Remotion</h3>
        </div>
      </div>
      <div className="aspect-video bg-dark-900/40">
        {loaded && PlayerComponent && RoadmapComp ? (
          <PlayerComponent
            component={RoadmapComp}
            durationInFrames={180}
            compositionWidth={1200}
            compositionHeight={500}
            fps={30}
            loop
            autoPlay
            controls={false}
            style={{ width: '100%', height: '100%' }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-dark-500 text-sm">Loading animation...</div>
          </div>
        )}
      </div>
    </div>
  );
}
