
import React from 'react';
import { ViewType, Subject, Lesson } from '../types';
import { GRADES, SUBJECTS, MOCK_LESSONS } from '../constants';

interface QuizFlowProps {
  currentStep: ViewType;
  quizGrade: string;
  quizSubject: Subject | null;
  onSetStep: (step: ViewType) => void;
  onSetGrade: (grade: string) => void;
  onSetSubject: (sub: Subject) => void;
  onSetLesson: (lesson: Lesson) => void;
}

export const QuizFlow: React.FC<QuizFlowProps> = ({ 
  currentStep, quizGrade, quizSubject, onSetStep, onSetGrade, onSetSubject, onSetLesson 
}) => {

  // Step 1: Grade Selection
  if (currentStep === 'Quiz') {
    return (
      <div className="p-6 pt-16 min-h-screen bg-white">
        <h2 className="text-2xl font-black text-gray-900 mb-2">ශ්‍රේණිය තෝරන්න</h2>
        <p className="text-gray-400 text-sm font-medium mb-8 uppercase tracking-widest">Select your grade</p>
        <div className="grid grid-cols-1 gap-4">
          {GRADES.map(grade => (
            <button 
              key={grade}
              onClick={() => { onSetGrade(grade); onSetStep('Quiz_SubjectSelect'); }}
              className={`p-6 rounded-3xl border-2 text-left font-black transition-all active:scale-95 ${quizGrade === grade ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-50 bg-gray-50 text-gray-500'}`}
            >
              {grade}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Step 2: Subject Selection
  if (currentStep === 'Quiz_SubjectSelect') {
    return (
      <div className="p-6 pt-16 min-h-screen bg-white">
        <button onClick={() => onSetStep('Quiz')} className="mb-6 text-blue-600 font-bold flex items-center">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Back
        </button>
        <h2 className="text-2xl font-black text-gray-900 mb-2">විෂය තෝරන්න</h2>
        <p className="text-gray-400 text-sm font-medium mb-8 uppercase tracking-widest">Select Subject ({quizGrade})</p>
        <div className="grid grid-cols-2 gap-4">
          {SUBJECTS.map(sub => (
            <button 
              key={sub.id}
              onClick={() => { onSetSubject(sub); onSetStep('Quiz_LessonList'); }}
              className="p-6 rounded-[2rem] bg-gray-50 border border-gray-100 flex flex-col items-center group active:scale-95 transition-all"
            >
              <div className={`w-14 h-14 ${sub.color} rounded-2xl flex items-center justify-center text-3xl mb-3 shadow-sm group-hover:shadow-md`}>
                {sub.icon}
              </div>
              <span className="text-xs font-black text-gray-800">{sub.nameSi}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Step 3: Lesson Selection
  if (currentStep === 'Quiz_LessonList') {
    const lessons = MOCK_LESSONS.filter(l => l.grade === quizGrade && (l.subject === quizSubject?.nameSi || l.subject === quizSubject?.nameEn));

    return (
      <div className="p-6 pt-16 min-h-screen bg-white">
        <button onClick={() => onSetStep('Quiz_SubjectSelect')} className="mb-6 text-blue-600 font-bold flex items-center">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Back
        </button>
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl">{quizSubject?.icon}</div>
          <div>
            <h2 className="text-xl font-black text-gray-900 leading-tight">{quizSubject?.nameSi}</h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{quizGrade}</p>
          </div>
        </div>
        <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">පාඩම් ලැයිස්තුව • Lessons</h3>
        <div className="space-y-3">
          {lessons.length > 0 ? lessons.map((lesson, i) => (
            <button 
              key={lesson.id}
              onClick={() => { onSetLesson(lesson); onSetStep('Quiz_LessonPreview'); }}
              className="w-full p-5 rounded-3xl bg-white border border-gray-100 shadow-sm flex items-center space-x-4 active:scale-95 transition-all text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center font-black text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">{i+1}</div>
              <span className="text-sm font-black text-gray-800 flex-1">{lesson.title}</span>
              <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          )) : (
            <div className="py-20 text-center text-gray-400 font-bold uppercase text-xs tracking-widest border-2 border-dashed border-gray-100 rounded-[2rem]">
              No lessons added yet!
            </div>
          )}
        </div>
      </div>
    );
  }

  // Step 4: Short Notes Preview
  if (currentStep === 'Quiz_LessonPreview') {
    // This uses the current selectedLesson in App.tsx
    // The Preview UI will be handled by LessonDetail but we need to ensure it links to Quiz_Active
    return null; // Should not reach here if logic in App.tsx handles it
  }

  return null;
};
