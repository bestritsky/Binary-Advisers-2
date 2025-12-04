import React, { useState } from 'react';
import { X, CheckCircle, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../constants';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuizModal: React.FC<QuizModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  if (!isOpen) return null;

  const handleOptionClick = () => {
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setIsComplete(false);
  };

  const handleClose = () => {
    resetQuiz();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100 relative animate-fade-in-up">
        
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8">
          {!isComplete ? (
            <>
              <div className="mb-6">
                <span className="text-xs font-bold tracking-wider text-brand-600 uppercase">
                  Marketing Health Check
                </span>
                <div className="w-full bg-slate-100 h-2 rounded-full mt-2">
                  <div 
                    className="bg-brand-600 h-2 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-6 leading-tight">
                {QUIZ_QUESTIONS[currentStep].question}
              </h3>

              <div className="space-y-3">
                {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={handleOptionClick}
                    className="w-full text-left p-4 rounded-xl border-2 border-slate-100 hover:border-brand-500 hover:bg-brand-50 transition-all duration-200 group flex items-center justify-between"
                  >
                    <span className="font-medium text-slate-700 group-hover:text-brand-900">
                      {option}
                    </span>
                    <ArrowRight className="w-4 h-4 text-brand-500 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Diagnostic Complete
              </h3>
              <p className="text-slate-600 mb-8 text-lg">
                Based on your answers, your marketing isn't broken, but it might be <strong>blind</strong>. We can help you clarify your roadmap in under 30 days.
              </p>
              <a 
                href="#contact" 
                onClick={handleClose}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all bg-brand-600 rounded-full hover:bg-brand-700 hover:shadow-lg w-full"
              >
                Book Your Free Review
              </a>
              <p className="mt-4 text-sm text-slate-400">
                No obligation. Just clarity.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizModal;