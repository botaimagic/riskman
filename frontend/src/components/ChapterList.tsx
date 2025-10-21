import React from 'react';
import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Typography,
  LinearProgress,
  Box,
  Collapse
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import { Chapter, UserProgress } from '../types';

interface ChapterListProps {
  chapters: Chapter[];
  progress: UserProgress;
  onLessonSelect: (chapterId: string, lessonId: string) => void;
  currentLessonId?: string;
}

const ChapterList: React.FC<ChapterListProps> = ({
  chapters,
  progress,
  onLessonSelect,
  currentLessonId
}) => {
  const [openChapters, setOpenChapters] = React.useState<{ [key: string]: boolean }>({
    [chapters[0]?.id]: true // Open first chapter by default
  });

  const handleChapterClick = (chapterId: string) => {
    setOpenChapters(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId]
    }));
  };

  const getChapterProgress = (chapterId: string): number => {
    const chapterProg = progress.chapterProgress.find(cp => cp.chapterId === chapterId);
    return chapterProg?.progress || 0;
  };

  const isChapterCompleted = (chapterId: string): boolean => {
    return progress.completedChapters.includes(chapterId);
  };

  const isLessonCompleted = (lessonId: string): boolean => {
    return progress.completedLessons.includes(lessonId);
  };

  return (
    <Paper elevation={3}>
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography variant="h6">Course Content</Typography>
      </Box>
      <List>
        {chapters.map((chapter, index) => {
          const chapterProgress = getChapterProgress(chapter.id);
          const isCompleted = isChapterCompleted(chapter.id);

          return (
            <React.Fragment key={chapter.id}>
              <ListItem disablePadding>
                <ListItemButton onClick={() => handleChapterClick(chapter.id)}>
                  <ListItemIcon>
                    {isCompleted ? (
                      <CheckCircleIcon color="success" />
                    ) : (
                      <MenuBookIcon />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary={`Chapter ${index + 1}: ${chapter.title}`}
                    secondary={
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="caption" display="block" gutterBottom>
                          {chapter.lessons.length} lessons • {chapter.estimatedDuration} min
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={chapterProgress}
                          sx={{ height: 6, borderRadius: 3 }}
                        />
                      </Box>
                    }
                  />
                  {openChapters[chapter.id] ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
              </ListItem>

              <Collapse in={openChapters[chapter.id]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {chapter.lessons.map((lesson) => {
                    const lessonCompleted = isLessonCompleted(lesson.id);
                    const isCurrent = currentLessonId === lesson.id;

                    return (
                      <ListItemButton
                        key={lesson.id}
                        sx={{ pl: 4 }}
                        onClick={() => onLessonSelect(chapter.id, lesson.id)}
                        selected={isCurrent}
                      >
                        <ListItemIcon>
                          {lessonCompleted ? (
                            <CheckCircleIcon color="success" fontSize="small" />
                          ) : (
                            <PlayCircleOutlineIcon fontSize="small" />
                          )}
                        </ListItemIcon>
                        <ListItemText
                          primary={lesson.title}
                          secondary={`${lesson.type} • ${lesson.duration} min`}
                          primaryTypographyProps={{
                            variant: 'body2',
                            fontWeight: isCurrent ? 'bold' : 'normal'
                          }}
                        />
                      </ListItemButton>
                    );
                  })}
                </List>
              </Collapse>
            </React.Fragment>
          );
        })}
      </List>
    </Paper>
  );
};

export default ChapterList;
