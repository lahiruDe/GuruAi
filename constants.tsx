
import { Subject, Lesson, ExamPaper } from './types';

export const GRADES = [
  'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'A/L'
];

export const SUBJECTS: Subject[] = [
  { id: 'math', nameEn: 'Mathematics', nameSi: 'ගණිතය', icon: '📐', color: 'bg-red-50' },
  { id: 'sci', nameEn: 'Science', nameSi: 'විද්‍යාව', icon: '🧪', color: 'bg-purple-50' },
  { id: 'ict', nameEn: 'ICT', nameSi: 'තොරතුරු තාක්ෂණය', icon: '💻', color: 'bg-indigo-50' },
  { id: 'his', nameEn: 'History', nameSi: 'ඉතිහාසය', icon: '📜', color: 'bg-yellow-50' },
  { id: 'eng', nameEn: 'English', nameSi: 'ඉංග්‍රීසි', icon: '🔤', color: 'bg-blue-50' },
  { id: 'sinh', nameEn: 'Sinhala', nameSi: 'සිංහල', icon: '✍️', color: 'bg-rose-50' },
];

const MOCK_QUIZ = [
  { question: "පදාර්ථයේ මූලික ඒකකය කුමක්ද?", options: ["සෛලය", "පරමාණුව", "අණුව", "ඉලෙක්ට්‍රෝනය"], correctIndex: 1 },
  { question: "පදාර්ථයේ අවස්ථා ප්‍රධාන වශයෙන් කීයද?", options: ["2", "3", "4", "5"], correctIndex: 1 },
  { question: "ඝන අවස්ථාවේ ඇති ද්‍රව්‍යයකට නිශ්චිත හැඩයක් තිබේද?", options: ["ඔව්", "නැත", "සමහර විට", "කිව නොහැක"], correctIndex: 0 },
  { question: "ජලය වාෂ්ප වීම කුමන ක්‍රියාවලියක්ද?", options: ["ඝනීභවනය", "වාෂ්පීභවනය", "ද්‍රවීකරණය", "කැටි ගැසීම"], correctIndex: 1 },
  { question: "අයිස් ජලය බවට පත්වීම කුමක්ද?", options: ["දියවීම", "මිදීම", "වාෂ්ප වීම", "උත්සන්නිය"], correctIndex: 0 },
  { question: "පහත ඒවායින් වායුවක් නොවන්නේ කුමක්ද?", options: ["ඔක්සිජන්", "නයිට්‍රජන්", "ජල වාෂ්ප", "ලෝහ"], correctIndex: 3 },
  { question: "පදාර්ථයට ස්කන්ධයක් තිබේද?", options: ["ඔව්", "නැත", "සමහර පදාර්ථ වලට පමණි", "කිසිවක් නොවේ"], correctIndex: 0 },
  { question: "වායු අංශු අතර පරතරය?", options: ["ඉතා කුඩාය", "ඉතා විශාලය", "නැත", "වෙනස් නොවේ"], correctIndex: 1 },
  { question: "ද්‍රවයකට නිශ්චිත පරිමාවක් තිබේද?", options: ["ඔව්", "නැත", "සමහර විට", "කිව නොහැක"], correctIndex: 0 },
  { question: "පහත ඒවායින් පදාර්ථයක් වන්නේ කුමක්ද?", options: ["ආලෝකය", "ශබ්දය", "වාතය", "තාපය"], correctIndex: 2 }
];

export const MOCK_LESSONS: Lesson[] = [
  {
    id: 'l1',
    title: 'පදාර්ථයේ ව්‍යුහය (Structure of Matter)',
    grade: 'Grade 10',
    duration: '15 min',
    subject: 'විද්‍යාව',
    language: 'Sinhala',
    teacher: 'Mrs. Kumari',
    thumbnail: '',
    content: `
      පදාර්ථය යනු ස්කන්ධයක් ඇති අවකාශයේ ඉඩක් ගන්නා ඕනෑම දෙයකි. 
      පදාර්ථය ප්‍රධාන අවස්ථා තුනකින් පවතී:
      1. ඝන (Solids) - නිශ්චිත හැඩයක් සහ පරිමාවක් ඇත.
      2. ද්‍රව (Liquids) - නිශ්චිත පරිමාවක් ඇති නමුත් නිශ්චිත හැඩයක් නැත.
      3. වායු (Gases) - නිශ්චිත හැඩයක් හෝ පරිමාවක් නැත.
      
      සියලුම පදාර්ථ සෑදී ඇත්තේ ඉතා කුඩා අංශු වලිනි. මෙම අංශු පරමාණු ලෙස හැඳින්වේ.
    `,
    quiz: MOCK_QUIZ
  },
  {
    id: 'l2',
    title: 'සමීකරණ හැඳින්වීම (Intro to Equations)',
    grade: 'Grade 10',
    duration: '20 min',
    subject: 'ගණිතය',
    language: 'Sinhala',
    teacher: 'Mr. Roshan',
    thumbnail: '',
    content: 'සමීකරණයක් යනු වීජීය ප්‍රකාශන දෙකක් සමාන බව පෙන්වන ප්‍රකාශනයකි. උදාහරණයක් ලෙස x + 5 = 10 මෙහි x හි අගය 5 කි.',
    quiz: MOCK_QUIZ
  }
];

export const LATEST_EXAMS: ExamPaper[] = [];
