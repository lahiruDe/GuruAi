
import React, { useState } from 'react';
import { SUBJECTS, GRADES, MOCK_LESSONS } from '../constants';
import { Lesson } from '../types';

interface HomeProps {
  userGrade: string;
  onSelectSubject: (subjectId: string) => void;
  onSelectGrade: (grade: string) => void;
  onSelectLesson: (lesson: Lesson) => void;
}

export const Home: React.FC<HomeProps> = ({ userGrade, onSelectSubject, onSelectGrade, onSelectLesson }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLessons = MOCK_LESSONS.filter(l => l.grade === userGrade);

  return (
    <div className="pb-28 bg-white min-h-screen">
      {/* Header & Search */}
      <div className="px-6 pt-12 pb-6 bg-white sticky top-0 z-30">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xl shadow-lg shadow-blue-100 font-black">G</div>
            <h1 className="text-xl font-black text-gray-900 tracking-tight">GuruAi</h1>
          </div>
          <button className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 border border-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <input 
            type="text" 
            placeholder="පාඩම්, විෂයයන් සොයන්න..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Grade Selector - Horizontal Chips */}
      <div className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Select Grade • ශ්‍රේණිය</h2>
        </div>
        <div className="flex space-x-2 overflow-x-auto hide-scrollbar pb-2">
          {GRADES.map((grade) => (
            <button
              key={grade}
              onClick={() => onSelectGrade(grade)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black whitespace-nowrap transition-all border ${
                userGrade === grade 
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100 scale-105' 
                  : 'bg-white border-gray-100 text-gray-400 hover:border-blue-200'
              }`}
            >
              {grade}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Banner */}
      <div className="px-6 mb-10">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-100">
          <div className="relative z-10 max-w-[70%]">
            <h3 className="text-xl font-black mb-2 leading-tight">අද මොනවාද ඉගෙන ගන්නේ?</h3>
            <p className="text-indigo-100 text-[10px] font-bold uppercase tracking-widest opacity-80">ඔබේ විෂය තෝරාගෙන පාඩම් ආරම්භ කරන්න.</p>
          </div>
          <div className="absolute -right-4 -bottom-4 text-8xl opacity-20 transform rotate-12">📝</div>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="px-6 mb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest">Subjects • විෂයයන්</h2>
          <button className="text-[10px] font-bold text-blue-600 uppercase">View All</button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {SUBJECTS.map((subject) => (
            <button 
              key={subject.id} 
              onClick={() => onSelectSubject(subject.id)}
              className="flex flex-col items-center group active:scale-90 transition-transform"
            >
              <div className={`w-16 h-16 ${subject.color} rounded-[1.5rem] flex items-center justify-center text-3xl mb-2 border border-white shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all`}>
                {subject.icon}
              </div>
              <span className="text-[10px] font-black text-gray-800 text-center leading-tight">{subject.nameSi}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Latest Lessons / Videos */}
      <div className="px-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest">Latest Lessons • අලුත්ම පාඩම්</h2>
        </div>
        <div className="flex space-x-4 overflow-x-auto hide-scrollbar pb-6">
          {filteredLessons.map((lesson) => (
            <button 
              key={lesson.id}
              onClick={() => onSelectLesson(lesson)}
              className="flex-shrink-0 w-64 bg-white rounded-[2rem] border border-gray-100 shadow-sm p-4 text-left group hover:shadow-xl transition-all"
            >
              <div className="relative h-32 bg-gray-100 rounded-2xl mb-4 overflow-hidden flex items-center justify-center text-3xl grayscale group-hover:grayscale-0 transition-all">
                🎬
                <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-blue-600 shadow-lg">
                      <svg className="w-5 h-5 fill-current ml-1" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                   </div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1 block">{lesson.subject}</span>
              <h4 className="text-sm font-black text-gray-900 leading-tight mb-1 truncate">{lesson.title}</h4>
              <p className="text-[10px] text-gray-400 font-bold uppercase">{lesson.duration} • {lesson.teacher}</p>
            </button>
          ))}
          {filteredLessons.length === 0 && (
            <div className="w-full py-10 text-center bg-gray-50 rounded-[2rem] border border-dashed border-gray-200">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Soon more lessons!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
