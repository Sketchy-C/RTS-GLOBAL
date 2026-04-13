// src/components/Intro/Home.jsx
import React, { useState } from 'react'
import OnboardingQuiz from '../Onboarding/OnboardingQuiz'

function Home() {
  const [showQuiz, setShowQuiz] = useState(false)

  if (showQuiz) {
    return <OnboardingQuiz onClose={() => setShowQuiz(false)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-6 transition-colors duration-300">
      <div className="relative z-10 max-w-4xl w-full">
        {/* RFID wave indicator */}

  <div className="absolute inset-0 bg-waves dark:bg-waves opacity-100" />
  
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-1">
            <div className="w-2 h-8 bg-sky-400/60 rounded-full animate-pulse"></div>
            <div className="w-2 h-12 bg-sky-400/70 rounded-full animate-pulse"></div>
            <div className="w-2 h-16 bg-sky-500/80 rounded-full animate-pulse"></div>
            <div className="w-2 h-12 bg-sky-400/70 rounded-full animate-pulse"></div>
            <div className="w-2 h-8 bg-sky-400/60 rounded-full animate-pulse"></div>
          </div>
        </div>

        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sky-400/40 dark:border-sky-400/30 bg-white/60 dark:bg-slate-800/50 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-500 dark:bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500 dark:bg-sky-400"></span>
            </span>
            <span className="text-sky-600 dark:text-sky-300 text-sm font-medium tracking-wide uppercase">
              Welcome
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold">
            <span className="text-slate-800 dark:text-white">Welcome to </span>
            <span className="bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 dark:from-sky-300 dark:via-sky-400 dark:to-sky-500 bg-clip-text text-transparent">
              RTS Global
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Your only solution needed for{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-sky-600 dark:text-sky-300 font-semibold">
                RFID Tracking
              </span>
              <span className="absolute bottom-1 left-0 w-full h-2 bg-sky-400/30 dark:bg-sky-400/20 -rotate-1"></span>
            </span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <span className="px-4 py-2 text-sm text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-800/50 backdrop-blur-sm rounded-full border border-sky-400/30 dark:border-sky-400/20">
              Real-time Location
            </span>
            <span className="px-4 py-2 text-sm text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-800/50 backdrop-blur-sm rounded-full border border-sky-400/30 dark:border-sky-400/20">
              Asset Management
            </span>
            <span className="px-4 py-2 text-sm text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-800/50 backdrop-blur-sm rounded-full border border-sky-400/30 dark:border-sky-400/20">
              Inventory Control
            </span>
            <span className="px-4 py-2 text-sm text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-800/50 backdrop-blur-sm rounded-full border border-sky-400/30 dark:border-sky-400/20">
              Supply Chain
            </span>
          </div>

          <div className="pt-8">
            <button 
              onClick={() => setShowQuiz(true)}
              className="group relative px-8 py-3 bg-gradient-to-r from-sky-500 to-sky-600 text-white font-medium rounded-full shadow-lg shadow-sky-500/30 dark:shadow-sky-500/25 hover:shadow-sky-500/40 dark:hover:shadow-sky-500/40 transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>

          <p className="text-slate-400 dark:text-slate-500 text-sm pt-8">
            Precision tracking • Real-time visibility • Complete control
          </p>
        </div>

        <div className="absolute -bottom-12 right-0 opacity-10 dark:opacity-10">
          <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="1">
            <path d="M20 12H4M12 4v16M6 8h.01M6 16h.01M18 8h.01M18 16h.01M9 6h6M9 18h6" />
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="5" strokeDasharray="2 2" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default Home