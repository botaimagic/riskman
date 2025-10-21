import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { courses } from './data/courseData';
import {
  getProgress,
  updateProgress,
  calculateProgress,
  initializeProgress
} from './data/progressData';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes

// Get all courses
app.get('/api/courses', (req: Request, res: Response) => {
  try {
    const courseSummaries = courses.map(course => ({
      id: course.id,
      title: course.title,
      description: course.description,
      category: course.category,
      level: course.level,
      estimatedDuration: course.estimatedDuration,
      chaptersCount: course.chapters.length,
      lessonsCount: course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0)
    }));
    res.json(courseSummaries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

// Get specific course details
app.get('/api/courses/:courseId', (req: Request, res: Response) => {
  try {
    const { courseId } = req.params;
    const course = courses.find(c => c.id === courseId);

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch course' });
  }
});

// Get user progress for a course
app.get('/api/progress/:userId/:courseId', (req: Request, res: Response) => {
  try {
    const { userId, courseId } = req.params;

    const course = courses.find(c => c.id === courseId);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    let progress = getProgress(userId, courseId);

    if (!progress) {
      progress = initializeProgress(userId, courseId);
    }

    // Calculate total lessons
    const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);

    // Calculate progress percentages
    progress = calculateProgress(progress, totalLessons, course.chapters);

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

// Update user progress
app.post('/api/progress/:userId/:courseId', (req: Request, res: Response) => {
  try {
    const { userId, courseId } = req.params;
    const { lessonId, chapterId } = req.body;

    if (!lessonId || !chapterId) {
      return res.status(400).json({ error: 'lessonId and chapterId are required' });
    }

    const course = courses.find(c => c.id === courseId);
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    // Update progress
    let progress = updateProgress(userId, courseId, lessonId, chapterId);

    // Calculate total lessons
    const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);

    // Recalculate progress percentages
    progress = calculateProgress(progress, totalLessons, course.chapters);

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update progress' });
  }
});

// Get specific lesson
app.get('/api/courses/:courseId/chapters/:chapterId/lessons/:lessonId',
  (req: Request, res: Response) => {
    try {
      const { courseId, chapterId, lessonId } = req.params;

      const course = courses.find(c => c.id === courseId);
      if (!course) {
        return res.status(404).json({ error: 'Course not found' });
      }

      const chapter = course.chapters.find(ch => ch.id === chapterId);
      if (!chapter) {
        return res.status(404).json({ error: 'Chapter not found' });
      }

      const lesson = chapter.lessons.find(l => l.id === lessonId);
      if (!lesson) {
        return res.status(404).json({ error: 'Lesson not found' });
      }

      res.json(lesson);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch lesson' });
    }
  }
);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`API: http://localhost:${PORT}/api/courses`);
});
