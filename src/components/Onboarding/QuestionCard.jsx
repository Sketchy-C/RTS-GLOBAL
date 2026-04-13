// src/components/Onboarding/QuestionCard.jsx
import React from 'react'

function QuestionCard({ 
  question, 
  options, 
  selectedOption, 
  onSelect, 
  onNext, 
  onBack,
  isFirst,
  canProceed 
}) {
  return (
    <div className="max-w-2xl w-full mx-auto">
      {/* Question */}
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 dark:text-white mb-8 text-center">
        {question}
      </h2>
      
      {/* Options */}
      <div className="space-y-3 mb-8">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.value)}
            className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 ${
              selectedOption === option.value
                ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/30 shadow-md shadow-sky-500/20'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-sky-300 dark:hover:border-sky-600'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                selectedOption === option.value
                  ? 'bg-sky-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
              }`}>
                {option.id}
              </span>
              <span className={`text-lg ${
                selectedOption === option.value
                  ? 'text-sky-700 dark:text-sky-200 font-medium'
                  : 'text-slate-700 dark:text-slate-300'
              }`}>
                {option.text}
              </span>
            </div>
          </button>
        ))}
      </div>
      
      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        <button
          onClick={onBack}
          className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
            isFirst
              ? 'invisible'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500'
          }`}
        >
          ← Back
        </button>
        
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`px-8 py-3 rounded-full font-medium transition-all duration-200 ${
            canProceed
              ? 'bg-gradient-to-r from-sky-500 to-sky-600 text-white shadow-lg shadow-sky-500/30 hover:shadow-sky-500/40 hover:scale-105'
              : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
          }`}
        >
          {isFirst ? 'Get Started' : 'Continue'}
        </button>
      </div>
    </div>
  )
}

export default QuestionCard