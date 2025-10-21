export interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  content: string;
  order: number;
  type: 'text' | 'video' | 'quiz' | 'interactive';
  duration: number; // in minutes
  quiz?: Quiz;
}

export interface Quiz {
  questions: QuizQuestion[];
  passingScore: number; // percentage
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Chapter {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  estimatedDuration: number; // in minutes
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'risk-management' | 'compliance' | 'strategy';
  level: 'beginner' | 'intermediate' | 'advanced';
  chapters: Chapter[];
  estimatedDuration: number; // in minutes
  createdAt: Date;
  updatedAt: Date;
}

export interface ChapterProgress {
  chapterId: string;
  progress: number; // 0-100
  completed: boolean;
  completedLessons: string[];
  completedAt?: Date;
}

export interface UserProgress {
  id: string;
  userId: string;
  courseId: string;
  overallProgress: number; // 0-100
  completedChapters: string[];
  completedLessons: string[];
  currentChapter: string;
  currentLesson: string;
  lastAccessedAt: Date;
  completedAt?: Date;
  chapterProgress: ChapterProgress[];
}
