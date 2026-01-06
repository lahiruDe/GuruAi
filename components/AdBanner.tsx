
import React from 'react';

export const AdBanner: React.FC = () => {
  return (
    <div className="w-full h-16 bg-blue-50 border-y border-blue-100 flex items-center justify-center overflow-hidden my-2">
      <div className="flex flex-col items-center">
        <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Sponsored Advertisement</span>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">Ad</div>
          <span className="text-sm font-medium text-blue-800">Learn English with Best Tutors!</span>
        </div>
      </div>
    </div>
  );
};
