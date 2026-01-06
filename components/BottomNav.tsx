
import React from 'react';
import { ViewType } from '../types';

interface NavItem {
  id: ViewType;
  labelEn: string;
  labelSi: string;
  icon: (active: boolean) => React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { 
    id: 'Quiz', labelEn: 'Quiz', labelSi: 'ප්‍රශ්න පත්තර',
    icon: (a) => <svg className={`w-6 h-6 ${a ? 'text-blue-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
  },
  { 
    id: 'AiClass', labelEn: 'AiClass', labelSi: 'AI පන්ති',
    icon: (a) => <svg className={`w-6 h-6 ${a ? 'text-blue-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
  },
  { 
    id: 'Home', labelEn: 'Home', labelSi: 'මුල් පිටුව',
    icon: (a) => (
      <div className={`w-14 h-14 -mt-10 rounded-full shadow-lg flex items-center justify-center transition-all ${a ? 'bg-blue-600 text-white scale-110 shadow-blue-300' : 'bg-white text-gray-400 border border-gray-100'}`}>
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
      </div>
    )
  },
  { 
    id: 'AIChat', labelEn: 'GuruAi', labelSi: 'GuruAi',
    icon: (a) => <svg className={`w-6 h-6 ${a ? 'text-blue-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
  },
  { 
    id: 'PastPaper', labelEn: 'PastPaper', labelSi: 'පසුගිය විභාග',
    icon: (a) => <svg className={`w-6 h-6 ${a ? 'text-blue-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
  },
];

export const BottomNav: React.FC<{ current: ViewType; onSelect: (v: ViewType) => void }> = ({ current, onSelect }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 h-20 px-2 pb-2 z-50 flex items-center justify-around">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item.id)}
          className="flex flex-col items-center flex-1 transition-all"
        >
          {item.icon(current === item.id)}
          {item.id !== 'Home' && (
            <div className="flex flex-col items-center mt-1">
               <span className={`text-[9px] leading-none text-center ${current === item.id ? 'text-blue-600 font-bold' : 'text-gray-400 font-medium'}`}>{item.labelSi}</span>
               <span className={`text-[7px] uppercase tracking-tighter ${current === item.id ? 'text-blue-600' : 'text-gray-300'}`}>{item.labelEn}</span>
            </div>
          )}
        </button>
      ))}
    </nav>
  );
};
