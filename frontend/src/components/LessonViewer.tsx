import React, { useState } from 'react';
import {
  Paper,
  Typography,
  Box,
  Button,
  Stack,
  Chip
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import QuizIcon from '@mui/icons-material/Quiz';
import { Lesson } from '../types';
import QuizComponent from './QuizComponent';

interface LessonViewerProps {
  lesson: Lesson;
  isCompleted: boolean;
  onComplete: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
  hasNext: boolean;
  hasPrevious: boolean;
}

const LessonViewer: React.FC<LessonViewerProps> = ({
  lesson,
  isCompleted,
  onComplete,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious
}) => {
  const [quizPassed, setQuizPassed] = useState(false);

  const handleQuizComplete = (passed: boolean) => {
    setQuizPassed(passed);
    if (passed) {
      onComplete();
    }
  };

  const handleMarkComplete = () => {
    onComplete();
    if (hasNext && onNext) {
      onNext();
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, height: '100%', overflow: 'auto' }}>
      <Box sx={{ mb: 3 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
          <Chip
            label={lesson.type.toUpperCase()}
            size="small"
            color="primary"
            variant="outlined"
          />
          <Chip
            label={`${lesson.duration} min`}
            size="small"
            variant="outlined"
          />
          {isCompleted && (
            <Chip
              icon={<CheckCircleIcon />}
              label="Completed"
              size="small"
              color="success"
            />
          )}
        </Stack>

        <Typography variant="h4" gutterBottom>
          {lesson.title}
        </Typography>
      </Box>

      {lesson.type === 'quiz' && lesson.quiz ? (
        <QuizComponent
          quiz={lesson.quiz}
          onComplete={handleQuizComplete}
          isCompleted={isCompleted || quizPassed}
        />
      ) : (
        <Box
          sx={{ mb: 4 }}
          dangerouslySetInnerHTML={{ __html: lesson.content }}
        />
      )}

      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mt: 4, pt: 3, borderTop: 1, borderColor: 'divider' }}
      >
        <Button
          variant="outlined"
          startIcon={<NavigateBeforeIcon />}
          onClick={onPrevious}
          disabled={!hasPrevious}
        >
          Previous
        </Button>

        <Box>
          {!isCompleted && lesson.type !== 'quiz' && (
            <Button
              variant="contained"
              color="success"
              startIcon={<CheckCircleIcon />}
              onClick={handleMarkComplete}
              sx={{ mr: 2 }}
            >
              Mark as Complete
            </Button>
          )}

          {lesson.type === 'quiz' && !isCompleted && !quizPassed && (
            <Typography variant="body2" color="text.secondary">
              Complete the quiz to proceed
            </Typography>
          )}
        </Box>

        <Button
          variant="contained"
          endIcon={<NavigateNextIcon />}
          onClick={onNext}
          disabled={!hasNext}
        >
          Next
        </Button>
      </Stack>
    </Paper>
  );
};

export default LessonViewer;
