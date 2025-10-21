import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Button,
  Breadcrumbs,
  Link
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import { useParams, useNavigate } from 'react-router-dom';
import { Course, UserProgress, Lesson } from '../types';
import { courseApi } from '../services/api';
import ProgressBar from '../components/ProgressBar';
import ChapterList from '../components/ChapterList';
import LessonViewer from '../components/LessonViewer';

const DEMO_USER_ID = 'user-1'; // In production, get from authentication

const CoursePage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();

  const [course, setCourse] = useState<Course | null>(null);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [currentChapterId, setCurrentChapterId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadCourseData();
  }, [courseId]);

  const loadCourseData = async () => {
    if (!courseId) return;

    try {
      setLoading(true);
      setError('');

      const [courseData, progressData] = await Promise.all([
        courseApi.getCourse(courseId),
        courseApi.getProgress(DEMO_USER_ID, courseId)
      ]);

      setCourse(courseData);
      setProgress(progressData);

      // Set initial lesson
      if (courseData.chapters.length > 0) {
        const firstChapter = courseData.chapters[0];
        if (firstChapter.lessons.length > 0) {
          setCurrentLesson(firstChapter.lessons[0]);
          setCurrentChapterId(firstChapter.id);
        }
      }
    } catch (err) {
      setError('Failed to load course data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLessonSelect = (chapterId: string, lessonId: string) => {
    if (!course) return;

    const chapter = course.chapters.find(ch => ch.id === chapterId);
    if (chapter) {
      const lesson = chapter.lessons.find(l => l.id === lessonId);
      if (lesson) {
        setCurrentLesson(lesson);
        setCurrentChapterId(chapterId);
      }
    }
  };

  const handleLessonComplete = async () => {
    if (!currentLesson || !courseId || !progress) return;

    try {
      const updatedProgress = await courseApi.updateProgress(
        DEMO_USER_ID,
        courseId,
        currentLesson.id,
        currentChapterId
      );
      setProgress(updatedProgress);
    } catch (err) {
      console.error('Failed to update progress:', err);
    }
  };

  const getNextLesson = (): { chapterId: string; lesson: Lesson } | null => {
    if (!course || !currentLesson) return null;

    const currentChapter = course.chapters.find(ch => ch.id === currentChapterId);
    if (!currentChapter) return null;

    const currentLessonIndex = currentChapter.lessons.findIndex(
      l => l.id === currentLesson.id
    );

    // Next lesson in same chapter
    if (currentLessonIndex < currentChapter.lessons.length - 1) {
      return {
        chapterId: currentChapterId,
        lesson: currentChapter.lessons[currentLessonIndex + 1]
      };
    }

    // First lesson of next chapter
    const currentChapterIndex = course.chapters.findIndex(
      ch => ch.id === currentChapterId
    );
    if (currentChapterIndex < course.chapters.length - 1) {
      const nextChapter = course.chapters[currentChapterIndex + 1];
      if (nextChapter.lessons.length > 0) {
        return {
          chapterId: nextChapter.id,
          lesson: nextChapter.lessons[0]
        };
      }
    }

    return null;
  };

  const getPreviousLesson = (): { chapterId: string; lesson: Lesson } | null => {
    if (!course || !currentLesson) return null;

    const currentChapter = course.chapters.find(ch => ch.id === currentChapterId);
    if (!currentChapter) return null;

    const currentLessonIndex = currentChapter.lessons.findIndex(
      l => l.id === currentLesson.id
    );

    // Previous lesson in same chapter
    if (currentLessonIndex > 0) {
      return {
        chapterId: currentChapterId,
        lesson: currentChapter.lessons[currentLessonIndex - 1]
      };
    }

    // Last lesson of previous chapter
    const currentChapterIndex = course.chapters.findIndex(
      ch => ch.id === currentChapterId
    );
    if (currentChapterIndex > 0) {
      const prevChapter = course.chapters[currentChapterIndex - 1];
      const lastLesson = prevChapter.lessons[prevChapter.lessons.length - 1];
      if (lastLesson) {
        return {
          chapterId: prevChapter.id,
          lesson: lastLesson
        };
      }
    }

    return null;
  };

  const handleNext = () => {
    const next = getNextLesson();
    if (next) {
      setCurrentLesson(next.lesson);
      setCurrentChapterId(next.chapterId);
    }
  };

  const handlePrevious = () => {
    const prev = getPreviousLesson();
    if (prev) {
      setCurrentLesson(prev.lesson);
      setCurrentChapterId(prev.chapterId);
    }
  };

  if (loading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error || !course || !progress) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">{error || 'Course not found'}</Alert>
      </Container>
    );
  }

  const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
  const isLessonCompleted = currentLesson
    ? progress.completedLessons.includes(currentLesson.id)
    : false;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          underline="hover"
          sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
          color="inherit"
          onClick={() => navigate('/')}
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="small" />
          Courses
        </Link>
        <Typography color="text.primary">{course.title}</Typography>
      </Breadcrumbs>

      <Typography variant="h3" gutterBottom>
        {course.title}
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        {course.description}
      </Typography>

      <ProgressBar
        progress={progress}
        totalChapters={course.chapters.length}
        totalLessons={totalLessons}
      />

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <ChapterList
            chapters={course.chapters}
            progress={progress}
            onLessonSelect={handleLessonSelect}
            currentLessonId={currentLesson?.id}
          />
        </Grid>

        <Grid item xs={12} md={8}>
          {currentLesson ? (
            <LessonViewer
              lesson={currentLesson}
              isCompleted={isLessonCompleted}
              onComplete={handleLessonComplete}
              onNext={handleNext}
              onPrevious={handlePrevious}
              hasNext={getNextLesson() !== null}
              hasPrevious={getPreviousLesson() !== null}
            />
          ) : (
            <Alert severity="info">Select a lesson to begin</Alert>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default CoursePage;
