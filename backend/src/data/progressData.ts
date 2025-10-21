import { UserProgress } from '../types';

// In-memory storage for user progress (replace with database in production)
export let userProgressStore: Map<string, UserProgress> = new Map();

export const initializeProgress = (userId: string, courseId: string): UserProgress => {
  const progressId = `${userId}-${courseId}`;

  const newProgress: UserProgress = {
    id: progressId,
    userId,
    courseId,
    overallProgress: 0,
    completedChapters: [],
    completedLessons: [],
    currentChapter: 'chapter-1',
    currentLesson: 'lesson-1-1',
    lastAccessedAt: new Date(),
    chapterProgress: []
  };

  userProgressStore.set(progressId, newProgress);
  return newProgress;
};

export const getProgress = (userId: string, courseId: string): UserProgress | undefined => {
  const progressId = `${userId}-${courseId}`;
  return userProgressStore.get(progressId);
};

export const updateProgress = (
  userId: string,
  courseId: string,
  lessonId: string,
  chapterId: string
): UserProgress => {
  const progressId = `${userId}-${courseId}`;
  let progress = userProgressStore.get(progressId);

  if (!progress) {
    progress = initializeProgress(userId, courseId);
  }

  // Add lesson to completed lessons if not already there
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }

  // Update current position
  progress.currentChapter = chapterId;
  progress.currentLesson = lessonId;
  progress.lastAccessedAt = new Date();

  userProgressStore.set(progressId, progress);
  return progress;
};

export const calculateProgress = (
  progress: UserProgress,
  totalLessons: number,
  chaptersData: any[]
): UserProgress => {
  // Calculate overall progress
  progress.overallProgress = totalLessons > 0
    ? Math.round((progress.completedLessons.length / totalLessons) * 100)
    : 0;

  // Calculate chapter progress
  progress.chapterProgress = chaptersData.map(chapter => {
    const chapterLessons = chapter.lessons.map((l: any) => l.id);
    const completedInChapter = progress.completedLessons.filter(
      lessonId => chapterLessons.includes(lessonId)
    );
    const chapterProgressPercent = chapterLessons.length > 0
      ? Math.round((completedInChapter.length / chapterLessons.length) * 100)
      : 0;
    const isCompleted = chapterProgressPercent === 100;

    // Update completed chapters list
    if (isCompleted && !progress.completedChapters.includes(chapter.id)) {
      progress.completedChapters.push(chapter.id);
    }

    return {
      chapterId: chapter.id,
      progress: chapterProgressPercent,
      completed: isCompleted,
      completedLessons: completedInChapter,
      completedAt: isCompleted ? new Date() : undefined
    };
  });

  // Check if course is complete
  if (progress.overallProgress === 100 && !progress.completedAt) {
    progress.completedAt = new Date();
  }

  return progress;
};
