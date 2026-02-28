'use client';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-950 border-t border-dark-800/50" role="contentinfo">
      <div className="section-container py-10 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <button
              onClick={scrollToTop}
              aria-label="Go to top"
              className="flex items-center gap-2 group mb-4"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/25">
                G
              </div>
              <span className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors">
                Grahm<span className="text-primary-400">OS</span>
              </span>
            </button>
            <p className="text-dark-400 text-sm leading-relaxed max-w-xs">
              Next-generation augmented and virtual reality platform. Rust-based M2M
              architecture powering enterprise-grade immersive experiences.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Platform</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Overview', id: 'platform' },
                { label: 'Architecture', id: 'architecture' },
                { label: 'Roadmap', id: 'roadmap' },
                { label: 'Hardware', id: 'hardware' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-dark-400 hover:text-primary-400 text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Resources</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="/allendale-arvr-technical-brief.html"
                  download
                  className="text-dark-400 hover:text-primary-400 text-sm transition-colors"
                >
                  Technical Brief
                </a>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('pilot')}
                  className="text-dark-400 hover:text-primary-400 text-sm transition-colors"
                >
                  Request a Pilot
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('architecture')}
                  className="text-dark-400 hover:text-primary-400 text-sm transition-colors"
                >
                  Dual Modality Spec
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:support@GrahmOS.com"
                  className="text-dark-400 hover:text-primary-400 text-sm transition-colors flex items-center gap-2"
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  support@GrahmOS.com
                </a>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-dark-400 hover:text-primary-400 text-sm transition-colors"
                >
                  Contact Form
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} Allendale AR/VR Platform &mdash; Powered by GrahmOS. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:support@GrahmOS.com"
              className="text-dark-500 hover:text-primary-400 text-xs transition-colors"
            >
              support@GrahmOS.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
