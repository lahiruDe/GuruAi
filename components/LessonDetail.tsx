
import React, { useState } from 'react';
import { Lesson } from '../types';
import { GoogleGenAI, Modality } from "@google/genai";

interface LessonDetailProps {
  lesson: Lesson;
  onBack: () => void;
  onStartQuiz: () => void;
}

export const LessonDetail: React.FC<LessonDetailProps> = ({ lesson, onBack, onStartQuiz }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleAudioBroadcast = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `අද පාඩම ${lesson.title}. මේ පාඩමේ කෙටි සටහන ඇසුරින් දරුවෙකුට තේරුම් යන සරල විදිහට විනාඩියක විවරණයක් (lesson summary) කරන්න: ${lesson.content}`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const binaryString = atob(base64Audio);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
        
        const dataInt16 = new Int16Array(bytes.buffer);
        const audioBuffer = audioContext.createBuffer(1, dataInt16.length, 24000);
        const channelData = audioBuffer.getChannelData(0);
        for (let i = 0; i < dataInt16.length; i++) channelData[i] = dataInt16[i] / 32768.0;

        const source = audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);
        source.onended = () => setIsPlaying(false);
        source.start();
      }
    } catch (error) {
      console.error("Audio generation failed:", error);
      setIsPlaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="bg-gray-50 px-6 pt-12 pb-8 rounded-b-[3rem] border-b border-gray-100">
        <button onClick={onBack} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em]">{lesson.subject} • {lesson.grade}</span>
        <h1 className="text-2xl font-black text-gray-900 mt-2 leading-tight">{lesson.title}</h1>
      </div>

      <div className="p-6 space-y-8">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest">Short Notes • කෙටි සටහන</h2>
          </div>
          <div className="bg-blue-50/30 p-6 rounded-[2rem] border border-blue-50 leading-relaxed text-gray-700 font-medium text-sm whitespace-pre-line">
            {lesson.content}
          </div>
        </section>

        <section className="bg-indigo-600 rounded-[2rem] p-6 text-white relative overflow-hidden shadow-xl shadow-indigo-100">
          <div className="relative z-10">
            <h3 className="text-lg font-black mb-1">AI Audio Broadcast</h3>
            <p className="text-[10px] font-bold text-indigo-100 uppercase tracking-widest mb-4">AI ගුරුතුමාගෙන් පාඩම අහන්න</p>
            <button 
              onClick={handleAudioBroadcast}
              disabled={isPlaying}
              className={`flex items-center space-x-3 px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-xs transition-all active:scale-95 ${isPlaying ? 'bg-indigo-400 cursor-not-allowed' : 'bg-white text-indigo-600 shadow-xl'}`}
            >
              <div className="w-6 h-6 flex items-center justify-center">
                {isPlaying ? (
                  <div className="flex space-x-0.5 items-end h-3">
                    <div className="w-1 bg-white animate-bounce h-full"></div>
                    <div className="w-1 bg-white animate-bounce [animation-delay:0.2s] h-1/2"></div>
                    <div className="w-1 bg-white animate-bounce [animation-delay:0.4s] h-3/4"></div>
                  </div>
                ) : (
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                )}
              </div>
              <span>{isPlaying ? 'Playing Summary...' : 'Listen to Broadcast'}</span>
            </button>
          </div>
          <div className="absolute -right-6 -bottom-6 text-8xl opacity-10">🎙️</div>
        </section>

        <section className="pt-4">
          <button 
            onClick={onStartQuiz}
            className="w-full bg-gray-900 text-white p-6 rounded-[2rem] flex items-center justify-between shadow-2xl active:scale-95 transition-all group"
          >
            <div className="text-left">
              <h3 className="font-black text-lg">Start Quiz</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Test your knowledge now</p>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-gray-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </button>
        </section>
      </div>
    </div>
  );
};
