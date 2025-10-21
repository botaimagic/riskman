import React from 'react';
import {
  Box,
  LinearProgress,
  Typography,
  Paper,
  Chip,
  Stack
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { UserProgress } from '../types';

interface ProgressBarProps {
  progress: UserProgress;
  totalChapters: number;
  totalLessons: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  totalChapters,
  totalLessons
}) => {
  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Your Progress
      </Typography>

      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Overall Progress
          </Typography>
          <Typography variant="body2" color="text.secondary" fontWeight="bold">
            {progress.overallProgress}%
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={progress.overallProgress}
          sx={{ height: 10, borderRadius: 5 }}
        />
      </Box>

      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Chip
          icon={<CheckCircleIcon />}
          label={`${progress.completedChapters.length} / ${totalChapters} Chapters`}
          color={progress.completedChapters.length === totalChapters ? 'success' : 'default'}
          variant={progress.completedChapters.length === totalChapters ? 'filled' : 'outlined'}
        />
        <Chip
          icon={<CheckCircleIcon />}
          label={`${progress.completedLessons.length} / ${totalLessons} Lessons`}
          color={progress.completedLessons.length === totalLessons ? 'success' : 'default'}
          variant={progress.completedLessons.length === totalLessons ? 'filled' : 'outlined'}
        />
      </Stack>

      {progress.completedAt && (
        <Box sx={{ mt: 2 }}>
          <Chip
            icon={<CheckCircleIcon />}
            label="Course Completed!"
            color="success"
            sx={{ fontWeight: 'bold' }}
          />
        </Box>
      )}
    </Paper>
  );
};

export default ProgressBar;
