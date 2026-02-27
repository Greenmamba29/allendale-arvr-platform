'use client';

import { useEffect, useRef, useState } from 'react';

interface RoadmapPhase {
  quarter: string;
  title: string;
  status: 'completed' | 'active' | 'upcoming';
  items: string[];
}

const phases: RoadmapPhase[] = [
  {
    quarter: 'Q1 2025',
    title: 'Foundation',
    status: 'completed',
    items: [
      'GrahmOS Rust kernel bootstrap',
      'M2M node mesh protocol v1',
      'Hardware abstraction layer',
      'Sensor fusion pipeline',
    ],
  },
  {
    quarter: 'Q2 2025',
    title: 'Core Runtime',
    status: 'completed',
    items: [
      'Dual-modality scene graph',
      'AR pass-through rendering',
      'VR immersion pipeline',
      'Zero-copy IPC channels',
    ],
  },
  {
    quarter: 'Q3 2025',
    title: 'Integration',
    status: 'completed',
    items: [
      'Spatial compute shaders',
      'DMA I/O bus implementation',
      'Secure enclave integration',
      'Multi-device mesh sync',
    ],
  },
  {
    quarter: 'Q4 2025',
    title: 'Developer SDK',
    status: 'active',
    items: [
      'Scene Graph SDK beta',
      'Cross-platform asset pipeline',
      'Developer documentation',
      'Reference application suite',
    ],
  },
  {
    quarter: 'Q1 2026',
    title: 'Enterprise Pilot',
    status: 'upcoming',
    items: [
      'Enterprise deployment tooling',
      'Fleet management dashboard',
      'Compliance & audit logging',
      'Pilot partner onboarding',
    ],
  },
  {
    quarter: 'Q2 2026',
    title: 'General Availability',
    status: 'upcoming',
    items: [
      'Production hardening',
      'Performance certification',
      'Partner ecosystem launch',
      'Public SDK release',
    ],
  },
];

function PulseNode({ status, index }: { status: string; index: number }) {
  const colors = {
    completed: { bg: 'bg-accent-500', ring: 'ring-accent-500/30', glow: 'shadow-accent-500/40' },
    active: { bg: 'bg-primary-500', ring: 'ring-primary-500/30', glow: 'shadow-primary-500/40' },
    upcoming: { bg: 'bg-dark-600', ring: 'ring-dark-500/20', glow: '' },
  };
  const c = colors[status as keyof typeof colors];

  return (
    <div className="relative flex items-center justify-center">
      {/* Pulse rings for active */}
      {status === 'active' && (
        <>
          <span
            className={`absolute w-10 h-10 rounded-full ${c.bg} opacity-20`}
            style={{
              animation: 'roadmapPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
              animationDelay: `${index * 300}ms`,
            }}
          />
          <span
            className={`absolute w-16 h-16 rounded-full ${c.bg} opacity-10`}
            style={{
              animation: 'roadmapPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
              animationDelay: `${index * 300 + 500}ms`,
            }}
          />
        </>
      )}
      {/* Completed check pulse */}
      {status === 'completed' && (
        <span
          className={`absolute w-10 h-10 rounded-full ${c.bg} opacity-15`}
          style={{
            animation: 'roadmapPulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            animationDelay: `${index * 400}ms`,
          }}
        />
      )}
      {/* Core node */}
      <div
        className={`relative w-5 h-5 rounded-full ${c.bg} ${c.glow} shadow-lg z-10 transition-all duration-500`}
      >
        {status === 'completed' && (
          <svg className="w-3 h-3 absolute top-1 left-1 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
    </div>
  );
}

function AnimatedLine({ status, nextStatus }: { status: string; nextStatus: string }) {
  const isActive = status === 'completed' || status === 'active';
  const color = status === 'completed' ? 'from-accent-500/60 to-accent-500/30' : 'from-primary-500/40 to-dark-700/20';

  return (
    <div className="relative h-1 flex-1 mx-1 rounded-full overflow-hidden bg-dark-800">
      {isActive && (
        <div className={`absolute inset-0 bg-gradient-to-r ${color} rounded-full`}>
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)`,
              animation: 'lineFlow 2.5s linear infinite',
            }}
          />
        </div>
      )}
    </div>
  );
}

export default function RoadmapSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="roadmap" className="section-padding relative" ref={sectionRef}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-700/50 to-transparent" />

      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
            Development Roadmap
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance">
            The Path to General Availability
          </h2>
          <p className="text-dark-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            From kernel bootstrap to enterprise deployment &mdash; every milestone
            engineered with precision.
          </p>
        </div>

        {/* Desktop Timeline (horizontal) */}
        <div className="hidden lg:block">
          {/* Pulse Line + Nodes */}
          <div className="flex items-center mb-8">
            {phases.map((phase, i) => (
              <div key={phase.quarter} className="flex items-center flex-1">
                <PulseNode status={phase.status} index={i} />
                {i < phases.length - 1 && (
                  <AnimatedLine status={phase.status} nextStatus={phases[i + 1].status} />
                )}
              </div>
            ))}
          </div>

          {/* Phase Cards */}
          <div className="grid grid-cols-6 gap-4">
            {phases.map((phase, i) => (
              <div
                key={phase.quarter}
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div
                  className={`glass-card p-4 h-full ${
                    phase.status === 'active'
                      ? 'border-primary-500/40 shadow-lg shadow-primary-500/10'
                      : phase.status === 'completed'
                      ? 'border-accent-500/20'
                      : ''
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-xs font-mono font-bold ${
                        phase.status === 'active'
                          ? 'text-primary-400'
                          : phase.status === 'completed'
                          ? 'text-accent-400'
                          : 'text-dark-500'
                      }`}
                    >
                      {phase.quarter}
                    </span>
                    {phase.status === 'active' && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary-500/20 text-primary-300 font-medium">
                        CURRENT
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-2">{phase.title}</h4>
                  <ul className="space-y-1">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <span
                          className={`w-1 h-1 rounded-full mt-1.5 flex-shrink-0 ${
                            phase.status === 'completed'
                              ? 'bg-accent-400'
                              : phase.status === 'active'
                              ? 'bg-primary-400'
                              : 'bg-dark-600'
                          }`}
                        />
                        <span className="text-xs text-dark-400 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Timeline (vertical) */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[13px] top-0 bottom-0 w-0.5 bg-dark-800 overflow-hidden">
              <div
                className="w-full bg-gradient-to-b from-accent-500 via-primary-500 to-transparent"
                style={{
                  height: `${((phases.filter(p => p.status !== 'upcoming').length) / phases.length) * 100}%`,
                  position: 'relative',
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent, rgba(255,255,255,0.4), transparent)',
                    animation: 'lineFlow 3s linear infinite',
                    transform: 'rotate(90deg)',
                  }}
                />
              </div>
            </div>

            {/* Phase Items */}
            <div className="space-y-6">
              {phases.map((phase, i) => (
                <div
                  key={phase.quarter}
                  className={`flex gap-4 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <div className="flex-shrink-0 pt-1">
                    <PulseNode status={phase.status} index={i} />
                  </div>
                  <div
                    className={`glass-card p-4 sm:p-5 flex-1 ${
                      phase.status === 'active'
                        ? 'border-primary-500/40 shadow-lg shadow-primary-500/10'
                        : phase.status === 'completed'
                        ? 'border-accent-500/20'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs font-mono font-bold ${
                          phase.status === 'active'
                            ? 'text-primary-400'
                            : phase.status === 'completed'
                            ? 'text-accent-400'
                            : 'text-dark-500'
                        }`}
                      >
                        {phase.quarter}
                      </span>
                      {phase.status === 'active' && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary-500/20 text-primary-300 font-medium">
                          CURRENT
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white mb-2">{phase.title}</h4>
                    <ul className="space-y-1.5">
                      {phase.items.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span
                            className={`w-1 h-1 rounded-full mt-1.5 flex-shrink-0 ${
                              phase.status === 'completed'
                                ? 'bg-accent-400'
                                : phase.status === 'active'
                                ? 'bg-primary-400'
                                : 'bg-dark-600'
                            }`}
                          />
                          <span className="text-xs text-dark-400 leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
