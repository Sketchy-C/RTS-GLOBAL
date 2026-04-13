// src/components/Onboarding/OnboardingQuiz.jsx
import React, { useState } from 'react'
import ProgressBar from './ProgressBar'
import QuestionCard from './QuestionCard'
import ResultsSummary from './ResultsSummary'
import { quizQuestions, classifyNeeds } from './quizData'

function OnboardingQuiz({ onClose }) {
  const [currentStep, setCurrentStep] = useState(1)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  const getVisibleQuestions = () => {
    return quizQuestions.filter(q => {
      if (!q.condition) return true
      return q.condition(answers)
    })
  }

  const visibleQuestions = getVisibleQuestions()
  const currentQuestion = visibleQuestions[currentStep - 1]
  const totalSteps = visibleQuestions.length
  const isLastStep = currentStep === totalSteps

  const handleSelect = (value) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }))
  }

  const handleNext = () => {
    if (isLastStep) {
      setShowResults(true)
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleRestart = () => {
    setCurrentStep(1)
    setAnswers({})
    setShowResults(false)
  }

  const needs = classifyNeeds(answers)

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-6 transition-colors duration-300">
        {onClose && (
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
        <ResultsSummary needs={needs} onRestart={handleRestart} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-6 transition-colors duration-300">
      {onClose && (
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors z-10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
      
      <div className="w-full max-w-3xl">
        <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
        
        <QuestionCard
          question={currentQuestion.question}
          options={currentQuestion.options}
          selectedOption={answers[currentQuestion.id]}
          onSelect={handleSelect}
          onNext={handleNext}
          onBack={handleBack}
          isFirst={currentStep === 1}
          canProceed={!!answers[currentQuestion.id]}
        />
      </div>
    </div>
  )
}

export default OnboardingQuiz