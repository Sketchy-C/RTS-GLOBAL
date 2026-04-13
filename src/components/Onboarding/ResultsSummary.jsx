// src/components/Onboarding/ResultsSummary.jsx
import React from 'react'

function ResultsSummary({ needs, onRestart }) {
  const packageName = (() => {
    if (needs.scale === "enterprise" || needs.sites === "multi_site") return "Enterprise";
    if (needs.scale === "large" || (needs.human.required && needs.asset.required)) return "Professional";
    if (needs.scale === "medium") return "Business";
    return "Essential";
  })();

  const scaleLabels = {
    'small': 'Small (1-100 items)',
    'medium': 'Medium (100-1,000 items)',
    'large': 'Large (1,000-10,000 items)',
    'enterprise': 'Enterprise (10,000+ items)'
  };

  return (
    <div className="max-w-3xl w-full mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-400/40 bg-green-50 dark:bg-green-900/30 backdrop-blur-sm mb-6">
          <span className="text-green-600 dark:text-green-400 text-sm font-medium">
            ✓ Assessment Complete
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
          Your Tracking Solution
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Based on your responses, here's what RTS Global recommends
        </p>
      </div>

      {/* Recommendation Card */}
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-8 border border-sky-200 dark:border-sky-800 mb-8">
        <div className="text-center mb-6">
          <span className="text-sm uppercase tracking-wider text-sky-600 dark:text-sky-400 font-medium">
            Recommended Package
          </span>
          <h3 className="text-4xl font-bold text-sky-700 dark:text-sky-300 mt-2">
            {packageName}
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Human Tracking */}
          {needs.human.required && (
            <div className="bg-white/60 dark:bg-slate-800/60 rounded-xl p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <h4 className="font-semibold text-slate-800 dark:text-white">Personnel Tracking</h4>
              </div>
              <ul className="space-y-2">
                {needs.human.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="text-sky-500 mt-1">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Asset Tracking */}
          {needs.asset.required && (
            <div className="bg-white/60 dark:bg-slate-800/60 rounded-xl p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-5 h-5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <h4 className="font-semibold text-slate-800 dark:text-white">Asset Tracking</h4>
              </div>
              <ul className="space-y-2">
                {needs.asset.types.map((type, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="text-sky-500 mt-1">•</span>
                    {type}
                  </li>
                ))}
                {needs.asset.subCategory && (
                  <li className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400 ml-4">
                    <span className="text-slate-400 mt-1">→</span>
                    {needs.asset.subCategory}
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-6 pt-6 border-t border-sky-200 dark:border-sky-800 space-y-2">
          {needs.purpose && (
            <div className="flex justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-400">Primary Purpose:</span>
              <span className="font-medium text-slate-800 dark:text-white">
                {needs.purpose}
              </span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-slate-600 dark:text-slate-400">Estimated Scale:</span>
            <span className="font-medium text-slate-800 dark:text-white">
              {scaleLabels[needs.scale] || needs.scale}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-600 dark:text-slate-400">Location Type:</span>
            <span className="font-medium text-slate-800 dark:text-white">
              {needs.sites === 'multi_site' ? 'Multiple Sites' : 'Single Location'}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="px-8 py-3 bg-gradient-to-r from-sky-500 to-sky-600 text-white font-medium rounded-full shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 transition-all duration-300 hover:scale-105">
          Schedule a Demo
        </button>
        <button 
          onClick={onRestart}
          className="px-8 py-3 text-slate-600 dark:text-slate-400 font-medium rounded-full border border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500 transition-all duration-300"
        >
          Start Over
        </button>
      </div>
    </div>
  )
}

export default ResultsSummary