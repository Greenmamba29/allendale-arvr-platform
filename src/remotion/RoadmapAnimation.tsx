'use client';

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion';

interface RoadmapPhase {
  quarter: string;
  title: string;
  status: 'completed' | 'active' | 'upcoming';
}

const phases: RoadmapPhase[] = [
  { quarter: 'Q1 2025', title: 'Foundation', status: 'completed' },
  { quarter: 'Q2 2025', title: 'Core Runtime', status: 'completed' },
  { quarter: 'Q3 2025', title: 'Integration', status: 'completed' },
  { quarter: 'Q4 2025', title: 'Developer SDK', status: 'active' },
  { quarter: 'Q1 2026', title: 'Enterprise Pilot', status: 'upcoming' },
  { quarter: 'Q2 2026', title: 'General Availability', status: 'upcoming' },
];

export const RoadmapComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const loopFrame = frame % durationInFrames;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #0f1117 0%, #132757 100%)',
        fontFamily: 'Inter, system-ui, sans-serif',
        padding: '40px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* Title */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 40,
          opacity: interpolate(loopFrame, [0, 20], [0, 1], {
            extrapolateRight: 'clamp',
          }),
          transform: `translateY(${interpolate(loopFrame, [0, 20], [20, 0], {
            extrapolateRight: 'clamp',
          })}px)`,
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: '#3388ff',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          Development Roadmap
        </div>
        <div style={{ fontSize: 32, fontWeight: 700, color: '#ffffff' }}>
          The Path to General Availability
        </div>
      </div>

      {/* Timeline */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          marginBottom: 24,
          padding: '0 20px',
        }}
      >
        {phases.map((phase, i) => {
          const nodeDelay = 20 + i * 15;
          const nodeProgress = spring({
            frame: loopFrame - nodeDelay,
            fps,
            config: { damping: 12, stiffness: 80 },
          });

          const pulseIntensity =
            phase.status === 'active'
              ? interpolate(
                  Math.sin((loopFrame * Math.PI * 2) / (fps * 1.5)),
                  [-1, 1],
                  [0.3, 1]
                )
              : phase.status === 'completed'
              ? 0.8
              : 0.3;

          const nodeColor =
            phase.status === 'completed'
              ? '#22c55e'
              : phase.status === 'active'
              ? '#3388ff'
              : '#444d62';

          return (
            <React.Fragment key={phase.quarter}>
              {/* Node */}
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: nodeProgress,
                  transform: `scale(${nodeProgress})`,
                }}
              >
                {/* Pulse ring for active */}
                {phase.status === 'active' && (
                  <div
                    style={{
                      position: 'absolute',
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      border: `2px solid ${nodeColor}`,
                      opacity: pulseIntensity * 0.4,
                      transform: `scale(${1 + pulseIntensity * 0.3})`,
                    }}
                  />
                )}
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    backgroundColor: nodeColor,
                    boxShadow: `0 0 ${pulseIntensity * 12}px ${nodeColor}`,
                  }}
                />
              </div>

              {/* Connecting line */}
              {i < phases.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: 2,
                    background: `linear-gradient(90deg, ${nodeColor}, ${
                      phases[i + 1].status === 'upcoming' ? '#444d62' : nodeColor
                    })`,
                    opacity: nodeProgress,
                    position: 'relative',
                    overflow: 'hidden',
                    borderRadius: 1,
                  }}
                >
                  {/* Flowing light */}
                  {phase.status !== 'upcoming' && (
                    <div
                      style={{
                        position: 'absolute',
                        top: -1,
                        width: 40,
                        height: 4,
                        background:
                          'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
                        borderRadius: 2,
                        left: `${interpolate(
                          loopFrame % (fps * 2),
                          [0, fps * 2],
                          [-20, 120],
                          { extrapolateRight: 'clamp' }
                        )}%`,
                      }}
                    />
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Phase Cards */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          padding: '0 20px',
        }}
      >
        {phases.map((phase, i) => {
          const cardDelay = 30 + i * 15;
          const cardProgress = spring({
            frame: loopFrame - cardDelay,
            fps,
            config: { damping: 14, stiffness: 60 },
          });

          const borderColor =
            phase.status === 'active'
              ? 'rgba(51, 136, 255, 0.5)'
              : phase.status === 'completed'
              ? 'rgba(34, 197, 94, 0.3)'
              : 'rgba(68, 77, 98, 0.3)';

          return (
            <div
              key={phase.quarter}
              style={{
                flex: 1,
                background: 'rgba(59, 66, 83, 0.2)',
                border: `1px solid ${borderColor}`,
                borderRadius: 12,
                padding: 14,
                opacity: cardProgress,
                transform: `translateY(${(1 - cardProgress) * 20}px)`,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontFamily: 'JetBrains Mono, monospace',
                  fontWeight: 600,
                  color:
                    phase.status === 'active'
                      ? '#3388ff'
                      : phase.status === 'completed'
                      ? '#22c55e'
                      : '#687591',
                  marginBottom: 4,
                }}
              >
                {phase.quarter}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#ffffff',
                }}
              >
                {phase.title}
              </div>
              {phase.status === 'active' && (
                <div
                  style={{
                    fontSize: 9,
                    marginTop: 6,
                    padding: '2px 8px',
                    borderRadius: 20,
                    background: 'rgba(51, 136, 255, 0.15)',
                    color: '#3388ff',
                    display: 'inline-block',
                    fontWeight: 500,
                  }}
                >
                  CURRENT
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
