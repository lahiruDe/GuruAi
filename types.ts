
export interface Subject {
  id: string;
  nameEn: string;
  nameSi: string;
  icon: string;
  color: string;
  description?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Lesson {
  id: string;
  title: string;
  grade: string;
  duration: string;
  subject: string;
  language: string;
  teacher: string;
  thumbnail: string;
  content: string; // Short notes
  quiz: QuizQuestion[];
}

export interface ExamPaper {
  id: string;
  subjectId: string;
  grade: number;
  year: number;
  title: string;
  thumbnail: string;
}

export type ViewType = 
  | 'Home' 
  | 'Quiz' 
  | 'Quiz_SubjectSelect' 
  | 'Quiz_LessonList' 
  | 'Quiz_LessonPreview' 
  | 'Quiz_Active' 
  | 'AiClass' 
  | 'AIChat' 
  | 'PastPaper' 
  | 'SubjectDetail' 
  | 'LessonDetail' 
  | 'GradeSelect';
