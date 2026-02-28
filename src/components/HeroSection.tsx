'use client';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen min-h-dvh flex items-center overflow-hidden" id="hero">
      {/* Background Effects — hidden on low-power mobile for performance */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-accent-500/8 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] hidden sm:block"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      <div className="section-container relative z-10 pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800/60 border border-dark-700/50 text-sm text-dark-300 mb-6 sm:mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" aria-hidden="true" />
            Allendale AR/VR Platform
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5rem] font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in-up">
            Immersive Reality,{' '}
            <span className="gradient-text">Engineered</span>
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            at the{' '}
            <span className="gradient-text">Hardware Level</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-dark-300 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed animate-fade-in-up animation-delay-200">
            GrahmOS powers a dual-modality AR/VR architecture built on Rust-based
            node communication. From machine-to-machine protocols to immersive
            rendering &mdash; every layer is purpose-built for enterprise spatial computing.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 animate-fade-in-up animation-delay-400">
            <button
              onClick={() => scrollToSection('pilot')}
              className="btn-primary text-base px-8 py-4 w-full sm:w-auto"
            >
              Request a Pilot
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <a
              href="/allendale-arvr-technical-brief.html"
              download
              className="btn-secondary text-base px-8 py-4 w-full sm:w-auto"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Technical Brief
            </a>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16 lg:mt-20 animate-fade-in-up animation-delay-600">
            {[
              { value: '<2ms', label: 'M2M Latency' },
              { value: 'Dual', label: 'AR + VR Modality' },
              { value: 'Rust', label: 'Core Runtime' },
              { value: '120Hz', label: 'Render Target' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-3 sm:p-0">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-dark-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
    </section>
  );
}
