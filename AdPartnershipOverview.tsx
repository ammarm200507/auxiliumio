import React from 'react';

// Simple icon components
const Icon = {
  Traffic: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Conversion: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Attribution: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Revenue: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Strategy: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  Creative: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Video: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  Promotions: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  ),
  Arrow: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  ),
  Check: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
};

export default function AdPartnershipOverview() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center space-y-6">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-50 text-blue-700 border border-blue-100">
            Target launch: January 18
          </span>
          <h1 className="text-5xl font-bold text-gray-900 tracking-tight">
            Ad Launch & Revenue Partnership Overview
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A high-level overview of how we launch ads, track performance, and align incentives.
          </p>
        </div>
      </section>

      {/* Problem vs Opportunity */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">The Problem</h2>
            </div>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">•</span>
                <span>Unmanaged ads with unclear performance</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">•</span>
                <span>No clear attribution for sales</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-500 mt-1">•</span>
                <span>Misaligned incentives between spend and results</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900">The Opportunity</h2>
            </div>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-green-500 mt-1">•</span>
                <span>Structured customer acquisition with clear tracking</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 mt-1">•</span>
                <span>Transparent attribution from first touch to repeat purchase</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 mt-1">•</span>
                <span>Revenue-aligned partnership model</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How the System Works */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          How the System Works
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: Icon.Traffic, title: 'Traffic Generation', desc: 'Strategic ad campaigns drive qualified visitors' },
            { icon: Icon.Conversion, title: 'Conversion Capture', desc: 'Visitors convert into customers with clear tracking' },
            { icon: Icon.Attribution, title: 'Attribution Layer', desc: 'Every sale is attributed to its source accurately' },
            { icon: Icon.Revenue, title: 'Revenue Alignment', desc: 'Partnership scales with your business growth' },
          ].map((step, idx) => (
            <div key={idx} className="relative">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm text-center">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-4 text-blue-600">
                  <step.icon />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
              {idx < 3 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-gray-300">
                  <Icon.Arrow />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Commission Model */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl p-10 border border-gray-200 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Commission Model (High-Level)
          </h2>
          <div className="space-y-4 text-gray-700">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon.Check />
              </div>
              <p>Client funds ad spend directly</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon.Check />
              </div>
              <p>Agency earns commission on online sales generated from ads</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon.Check />
              </div>
              <p>In-store sales tracked via reporting (initial phase)</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon.Check />
              </div>
              <p>Repeat purchases from acquired customers remain attributable</p>
            </div>
          </div>
          <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-100">
            <p className="text-sm text-amber-800">
              <strong>Note:</strong> Exact percentages finalized together
            </p>
          </div>
        </div>
      </section>

      {/* Attribution Roadmap */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Attribution Roadmap
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                <span className="text-purple-600 font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Phase 1</h3>
            </div>
            <p className="text-gray-600 mb-4">Manual + trust-based attribution</p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span>Initial tracking setup</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">•</span>
                <span>Manual reporting and verification</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center">
                <span className="text-indigo-600 font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Phase 2</h3>
            </div>
            <p className="text-gray-600 mb-4">Account-based system for repeat purchases and automation</p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-indigo-500 mt-1">•</span>
                <span>Automated attribution tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-500 mt-1">•</span>
                <span>Repeat purchase tracking</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-500 mt-1">•</span>
                <span>Streamlined reporting</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Deliverables
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Icon.Strategy, title: 'Campaign Strategy & Management', desc: 'End-to-end campaign planning and optimization' },
            { icon: Icon.Creative, title: 'Creative Development', desc: 'Custom ad creatives designed for performance' },
            { icon: Icon.Video, title: 'Video Editing & Delivery', desc: 'Professional video content for campaigns' },
            { icon: Icon.Promotions, title: 'Seasonal Promotions', desc: 'Ramadan → Prom campaigns and beyond' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-4 text-gray-700">
                <item.icon />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Launch Timeline */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Launch Timeline
        </h2>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          <div className="space-y-8">
            {[
              { title: 'Alignment', desc: 'Finalize partnership terms and expectations' },
              { title: 'Setup', desc: 'Campaign configuration and tracking implementation' },
              { title: 'Ads Live by Jan 18', desc: 'Launch campaigns and begin traffic generation' },
              { title: 'Optimization & Scale', desc: 'Continuous improvement and growth' },
            ].map((step, idx) => (
              <div key={idx} className="relative flex items-start gap-6">
                <div className="relative z-10 w-16 h-16 rounded-full bg-white border-4 border-blue-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 font-bold">{idx + 1}</span>
                </div>
                <div className="flex-1 bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                  <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Structure */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Partnership Structure
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Client Responsibilities</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <Icon.Check />
                <span>Fund ad spend directly</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon.Check />
                <span>Provide brand assets and guidelines</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon.Check />
                <span>Share sales data for attribution</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon.Check />
                <span>Review and approve campaign strategies</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Agency Responsibilities</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <Icon.Check />
                <span>Manage all campaign strategy and execution</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon.Check />
                <span>Develop and produce all creative assets</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon.Check />
                <span>Track and report on performance metrics</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon.Check />
                <span>Optimize campaigns for maximum ROI</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-12 border border-blue-100 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Move Forward?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Final details, specific percentages, and implementation specifics are best covered in a live discussion where we can address your questions directly.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors shadow-lg">
            Review Complete — Discuss Live
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}

