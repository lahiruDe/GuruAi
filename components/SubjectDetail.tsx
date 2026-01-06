
import React from 'react';
import { Subject, Lesson } from '../types';
import { SUBJECTS, MOCK_LESSONS } from '../constants';

interface SubjectDetailProps {
  subjectId: string;
  userGrade: string;
  onBack: () => void;
  onSelectLesson: (lesson: Lesson) => void;
}

export const SubjectDetail: React.FC<SubjectDetailProps> = ({ subjectId, userGrade, onBack, onSelectLesson }) => {
  const subject = SUBJECTS.find(s => s.id === subjectId);
  if (!subject) return null;

  const lessons = MOCK_LESSONS.filter(l => 
    (l.subject === subject.nameSi || l.subject === subject.nameEn) && 
    l.grade === userGrade
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className={`pt-12 pb-24 px-6 ${subject.color} relative overflow-hidden`}>
        <button onClick={onBack} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 active:scale-90 transition-transform">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <div className="relative z-10">
          <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-4xl shadow-xl mb-6">
            {subject.icon}
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-none mb-1">{subject.nameSi}</h1>
          <p className="text-sm font-bold text-gray-600 uppercase tracking-widest">{subject.nameEn} • {userGrade}</p>
        </div>
        <div className="absolute -right-8 -bottom-8 text-[150px] opacity-[0.05]">{subject.icon}</div>
      </div>

      <div className="px-6 -mt-12 relative z-20 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest">Lessons • පාඩම් මාලාව</h2>
          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase">{lessons.length} Lessons</span>
        </div>

        {lessons.length > 0 ? lessons.map((lesson, idx) => (
          <button 
            key={lesson.id} 
            onClick={() => onSelectLesson(lesson)}
            className="w-full bg-white rounded-3xl p-5 flex items-center space-x-4 shadow-sm border border-gray-100 active:scale-95 transition-all text-left group"
          >
            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-lg font-black text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              {idx + 1}
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-black text-gray-900 mb-0.5 leading-tight">{lesson.title}</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{lesson.duration}</p>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-blue-600 opacity-20 group-hover:opacity-100 transition-opacity">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </button>
        )) : (
          <div className="py-20 text-center bg-white rounded-[2rem] border-2 border-dashed border-gray-100">
            <span className="text-4xl block mb-4">🚧</span>
            <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">පාඩම් ඉතා ඉක්මනින් එකතු වේවි!</p>
          </div>
        )}
      </div>
    </div>
  );
};
