'use client';

export default function ContactSection() {
  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-700/50 to-transparent" />

      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-medium mb-4">
            Get in Touch
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Contact Us
          </h2>
          <p className="text-dark-300 text-base sm:text-lg leading-relaxed mb-10">
            Have questions about GrahmOS, the Allendale AR/VR Platform, or our
            enterprise pilot program? We&apos;re here to help.
          </p>

          {/* Contact Card */}
          <div className="glass-card p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Email */}
              <div className="text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400 mx-auto sm:mx-0 mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Email Support</h3>
                <a
                  href="mailto:support@GrahmOS.com"
                  className="text-primary-400 hover:text-primary-300 text-lg font-medium transition-colors"
                >
                  support@GrahmOS.com
                </a>
                <p className="text-dark-400 text-sm mt-2">
                  For technical inquiries, partnership discussions, and pilot program
                  details.
                </p>
              </div>

              {/* Response Time */}
              <div className="text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center text-accent-400 mx-auto sm:mx-0 mb-4">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Response Time</h3>
                <p className="text-accent-400 text-lg font-medium">&lt; 24 hours</p>
                <p className="text-dark-400 text-sm mt-2">
                  Our engineering team reviews every inquiry and responds within one
                  business day.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-dark-700/50 my-8" />

            {/* Quick contact CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a
                href="mailto:support@GrahmOS.com"
                className="btn-primary w-full sm:w-auto text-sm sm:text-base"
              >
                <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="truncate">Email support@GrahmOS.com</span>
              </a>
              <a
                href="/allendale-arvr-technical-brief.html"
                download
                className="btn-secondary w-full sm:w-auto text-sm sm:text-base"
              >
                <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Technical Brief
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
