
import React, { useState } from 'react';
import { ViewType, Lesson, Subject } from './types';
import { Home } from './components/Home';
import { AIChat } from './components/AIChat';
import { BottomNav } from './components/BottomNav';
import { SubjectDetail } from './components/SubjectDetail';
import { LessonDetail } from './components/LessonDetail';
import { Quiz } from './components/Quiz';
import { QuizFlow } from './components/QuizFlow';

const EmptyView: React.FC<{ title: string; icon: string }> = ({ title, icon }) => (
  <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-gray-50 pb-32">
    <div className="text-6xl mb-6 bg-white w-24 h-24 flex items-center justify-center rounded-[2rem] shadow-sm border border-gray-100">{icon}</div>
    <h2 className="text-xl font-black text-gray-800 mb-2">{title}</h2>
    <p className="text-gray-400 font-medium text-sm">ඉතා ඉක්මනින් මෙතැනට අලුත් දේවල් එකතු වේවි!</p>
  </div>
);

const App: React.FC = () => {
  const [userGrade, setUserGrade] = useState<string>(localStorage.getItem('userGrade') || 'Grade 10');
  const [currentView, setCurrentView] = useState<ViewType>('Home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  // Quiz Flow States
  const [quizGrade, setQuizGrade] = useState<string>(userGrade);
  const [quizSubject, setQuizSubject] = useState<Subject | null>(null);

  const handleGradeSelect = (grade: string) => {
    localStorage.setItem('userGrade', grade);
    setUserGrade(grade);
    setQuizGrade(grade);
  };

  const handleSelectSubject = (id: string) => {
    setSelectedSubjectId(id);
    setCurrentView('SubjectDetail');
  };

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setCurrentView('LessonDetail');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'Home':
        return <Home 
          userGrade={userGrade} 
          onSelectSubject={handleSelectSubject} 
          onSelectGrade={handleGradeSelect}
          onSelectLesson={handleSelectLesson}
        />;
      
      // Quiz Flow
      case 'Quiz':
      case 'Quiz_SubjectSelect':
      case 'Quiz_LessonList':
      case 'Quiz_LessonPreview':
        return (
          <QuizFlow 
            currentStep={currentView}
            quizGrade={quizGrade}
            quizSubject={quizSubject}
            onSetStep={setCurrentView}
            onSetGrade={setQuizGrade}
            onSetSubject={setQuizSubject}
            onSetLesson={setSelectedLesson}
          />
        );
      
      case 'Quiz_Active':
        return selectedLesson ? (
          <Quiz 
            questions={selectedLesson.quiz} 
            onClose={() => setCurrentView('Quiz_LessonList')} 
          />
        ) : null;

      case 'AiClass':
        return <EmptyView title="AI වීඩියෝ පන්ති" icon="🎬" />;
      case 'PastPaper':
        return <EmptyView title="පසුගිය විභාග ප්‍රශ්න පත්‍ර" icon="📚" />;
      
      case 'SubjectDetail':
        return selectedSubjectId ? (
          <SubjectDetail 
            subjectId={selectedSubjectId} 
            userGrade={userGrade}
            onBack={() => setCurrentView('Home')} 
            onSelectLesson={handleSelectLesson}
          />
        ) : null;
      
      case 'LessonDetail':
        return selectedLesson ? (
          <LessonDetail 
            lesson={selectedLesson} 
            onBack={() => setCurrentView('SubjectDetail')}
            onStartQuiz={() => setCurrentView('Quiz_Active')}
          />
        ) : null;

      case 'AIChat':
        return <AIChat />;
      default:
        return <Home userGrade={userGrade} onSelectSubject={handleSelectSubject} onSelectGrade={handleGradeSelect} onSelectLesson={handleSelectLesson} />;
    }
  };

  const hideNav = ['Quiz_Active', 'LessonDetail', 'Quiz_LessonPreview'].includes(currentView);

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative shadow-2xl overflow-x-hidden">
      {renderContent()}
      {!hideNav && (
        <BottomNav current={currentView.startsWith('Quiz') ? 'Quiz' : currentView} onSelect={setCurrentView} />
      )}
    </div>
  );
};

export default App;
