
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizProps {
  questions: QuizQuestion[];
  onClose: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ questions, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Take only first 10 questions if more exist
  const quizQuestions = questions.slice(0, 10);
  const currentQuestion = quizQuestions[currentIndex];

  const handleOptionClick = (idx: number) => {
    if (selectedIdx !== null) return;
    
    setSelectedIdx(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentIndex < quizQuestions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedIdx(null);
      } else {
        setIsFinished(true);
      }
    }, 1200);
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 text-center">
        <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center text-6xl mb-8 animate-bounce">
          {score > 7 ? '🏆' : score > 4 ? '👍' : '📚'}
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-2">විභාගය අවසන්!</h2>
        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-8">ඔබේ ලකුණු මට්ටම</p>
        <div className="text-7xl font-black text-blue-600 mb-12">
          {score} <span className="text-2xl text-gray-200">/ {quizQuestions.length}</span>
        </div>
        <button 
          onClick={onClose}
          className="w-full bg-gray-900 text-white py-5 rounded-[2rem] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-transform"
        >
          පිටුපසට යන්න
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 z-10">
        <button onClick={onClose} className="text-gray-400">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">ප්‍රශ්නය</span>
          <span className="font-black text-gray-900">{currentIndex + 1} / {quizQuestions.length}</span>
        </div>
        <div className="w-6"></div>
      </div>

      <div className="flex-1 p-6 flex flex-col justify-center">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 mb-8">
          <h3 className="text-lg font-black text-gray-900 leading-snug text-center">
            {currentQuestion.question}
          </h3>
        </div>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let bgColor = 'bg-white';
            let borderColor = 'border-gray-100';
            let textColor = 'text-gray-700';

            if (selectedIdx !== null) {
              if (idx === currentQuestion.correctIndex) {
                bgColor = 'bg-green-500';
                borderColor = 'border-green-600';
                textColor = 'text-white';
              } else if (idx === selectedIdx) {
                bgColor = 'bg-red-500';
                borderColor = 'border-red-600';
                textColor = 'text-white';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionClick(idx)}
                disabled={selectedIdx !== null}
                className={`w-full p-5 rounded-3xl border-2 text-left font-bold transition-all active:scale-98 flex items-center space-x-4 ${bgColor} ${borderColor} ${textColor}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-black ${selectedIdx !== null ? 'bg-white/20' : 'bg-gray-50'}`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="text-sm">{option}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
