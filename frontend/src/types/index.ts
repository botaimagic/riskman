export interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  content: string;
  order: number;
  type: 'text' | 'video' | 'quiz' | 'interactive';
  duration: number;
  quiz?: Quiz;
}

export interface Quiz {
  questions: QuizQuestion[];
  passingScore: number;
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
  estimatedDuration: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'risk-management' | 'compliance' | 'strategy';
  level: 'beginner' | 'intermediate' | 'advanced';
  chapters: Chapter[];
  estimatedDuration: number;
  createdAt: string;
  updatedAt: string;
}

export interface ChapterProgress {
  chapterId: string;
  progress: number;
  completed: boolean;
  completedLessons: string[];
  completedAt?: string;
}

export interface UserProgress {
  id: string;
  userId: string;
  courseId: string;
  overallProgress: number;
  completedChapters: string[];
  completedLessons: string[];
  currentChapter: string;
  currentLesson: string;
  lastAccessedAt: string;
  completedAt?: string;
  chapterProgress: ChapterProgress[];
}

export interface CourseSummary {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  estimatedDuration: number;
  chaptersCount: number;
  lessonsCount: number;
}
