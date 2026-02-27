'use client';

import { useState } from 'react';

export default function PilotSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="pilot" className="section-padding relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dark-700/50 to-transparent" />

      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <div className="max-w-2xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-medium mb-4">
              Early Access
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Request a Pilot
            </h2>
            <p className="text-dark-300 text-base sm:text-lg leading-relaxed">
              Join our enterprise pilot program and be among the first to deploy
              GrahmOS-powered spatial computing solutions in your organization.
            </p>
          </div>

          {submitted ? (
            <div className="glass-card p-8 sm:p-10 text-center">
              <div className="w-16 h-16 rounded-full bg-accent-500/20 border border-accent-500/30 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Request Received</h3>
              <p className="text-dark-400 text-sm">
                Thank you for your interest. Our team will reach out to you at the
                email provided. For immediate questions, contact{' '}
                <a href="mailto:support@GrahmOS.com" className="text-primary-400 hover:text-primary-300 transition-colors">
                  support@GrahmOS.com
                </a>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-dark-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/40 transition-all"
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-dark-300 mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/40 transition-all"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label htmlFor="org" className="block text-sm font-medium text-dark-300 mb-1.5">
                  Organization
                </label>
                <input
                  type="text"
                  id="org"
                  required
                  className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/40 transition-all"
                  placeholder="Acme Corp"
                />
              </div>
              <div className="mb-4">
                <label htmlFor="usecase" className="block text-sm font-medium text-dark-300 mb-1.5">
                  Intended Use Case
                </label>
                <select
                  id="usecase"
                  required
                  className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/40 transition-all appearance-none"
                >
                  <option value="">Select a use case</option>
                  <option value="training">Training & Simulation</option>
                  <option value="design">Design & Prototyping</option>
                  <option value="operations">Remote Operations</option>
                  <option value="collaboration">Spatial Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="mb-6">
                <label htmlFor="details" className="block text-sm font-medium text-dark-300 mb-1.5">
                  Additional Details
                </label>
                <textarea
                  id="details"
                  rows={3}
                  className="w-full px-4 py-3 bg-dark-800/50 border border-dark-700/50 rounded-xl text-white placeholder-dark-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/40 transition-all resize-none"
                  placeholder="Tell us about your deployment environment and requirements..."
                />
              </div>
              <button type="submit" className="btn-primary w-full py-4 text-base">
                Submit Pilot Request
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <p className="text-center text-xs text-dark-500 mt-4">
                Questions? Reach us directly at{' '}
                <a href="mailto:support@GrahmOS.com" className="text-primary-400 hover:text-primary-300 transition-colors">
                  support@GrahmOS.com
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
