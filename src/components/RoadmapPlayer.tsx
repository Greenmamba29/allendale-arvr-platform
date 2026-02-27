'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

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

  useEffect(() => {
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
  }, []);

  if (error || !loaded) {
    // Graceful fallback — the static roadmap section already renders the content
    return null;
  }

  if (!PlayerComponent || !RoadmapComp) return null;

  return (
    <div className="mt-8 glass-card overflow-hidden">
      <div className="p-4 sm:p-6 border-b border-dark-700/50">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
          <h3 className="text-sm font-semibold text-white">Roadmap Animation — Powered by Remotion</h3>
        </div>
      </div>
      <div className="aspect-video">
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
      </div>
    </div>
  );
}
