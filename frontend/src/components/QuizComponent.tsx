import React, { useState } from 'react';
import {
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Paper,
  Alert,
  Stack,
  Divider
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { Quiz } from '../types';

interface QuizComponentProps {
  quiz: Quiz;
  onComplete: (passed: boolean) => void;
  isCompleted: boolean;
}

const QuizComponent: React.FC<QuizComponentProps> = ({
  quiz,
  onComplete,
  isCompleted
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const totalQuestions = quiz.questions.length;

  const handleAnswerSelect = (questionIndex: number, answerIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answerIndex
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setShowResults(true);

    // Calculate score
    const correctAnswers = quiz.questions.filter(
      (q, index) => selectedAnswers[index] === q.correctAnswer
    ).length;

    const scorePercentage = (correctAnswers / totalQuestions) * 100;
    const passed = scorePercentage >= quiz.passingScore;

    onComplete(passed);
  };

  const calculateScore = () => {
    const correctAnswers = quiz.questions.filter(
      (q, index) => selectedAnswers[index] === q.correctAnswer
    ).length;
    return {
      correct: correctAnswers,
      total: totalQuestions,
      percentage: Math.round((correctAnswers / totalQuestions) * 100)
    };
  };

  const score = showResults ? calculateScore() : null;
  const passed = score ? score.percentage >= quiz.passingScore : false;

  const isAnswerCorrect = (questionIndex: number, answerIndex: number) => {
    return quiz.questions[questionIndex].correctAnswer === answerIndex;
  };

  if (showResults) {
    return (
      <Box>
        <Alert
          severity={passed ? 'success' : 'error'}
          icon={passed ? <CheckCircleIcon /> : <CancelIcon />}
          sx={{ mb: 3 }}
        >
          <Typography variant="h6">
            {passed ? 'Congratulations! You passed!' : 'Quiz not passed'}
          </Typography>
          <Typography variant="body2">
            Score: {score?.correct} / {score?.total} ({score?.percentage}%)
            <br />
            Passing Score: {quiz.passingScore}%
          </Typography>
        </Alert>

        <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
          Review Your Answers
        </Typography>

        {quiz.questions.map((question, qIndex) => {
          const userAnswer = selectedAnswers[qIndex];
          const isCorrect = userAnswer === question.correctAnswer;

          return (
            <Paper key={question.id} sx={{ p: 2, mb: 2 }}>
              <Stack direction="row" spacing={1} alignItems="flex-start">
                {isCorrect ? (
                  <CheckCircleIcon color="success" />
                ) : (
                  <CancelIcon color="error" />
                )}
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Question {qIndex + 1}: {question.question}
                  </Typography>

                  <Box sx={{ ml: 2 }}>
                    {question.options.map((option, oIndex) => {
                      const isUserAnswer = userAnswer === oIndex;
                      const isCorrectAnswer = question.correctAnswer === oIndex;

                      return (
                        <Typography
                          key={oIndex}
                          variant="body2"
                          sx={{
                            py: 0.5,
                            color: isCorrectAnswer
                              ? 'success.main'
                              : isUserAnswer
                              ? 'error.main'
                              : 'text.primary',
                            fontWeight: isCorrectAnswer || isUserAnswer ? 'bold' : 'normal'
                          }}
                        >
                          {isCorrectAnswer && '✓ '}
                          {isUserAnswer && !isCorrectAnswer && '✗ '}
                          {option}
                        </Typography>
                      );
                    })}
                  </Box>

                  {question.explanation && (
                    <Alert severity="info" sx={{ mt: 1 }}>
                      {question.explanation}
                    </Alert>
                  )}
                </Box>
              </Stack>
            </Paper>
          );
        })}

        {!passed && (
          <Button
            variant="contained"
            onClick={() => {
              setShowResults(false);
              setSubmitted(false);
              setSelectedAnswers({});
              setCurrentQuestionIndex(0);
            }}
            sx={{ mt: 2 }}
          >
            Retry Quiz
          </Button>
        )}
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Quiz: {totalQuestions} Questions
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        Passing Score: {quiz.passingScore}%
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Question {currentQuestionIndex + 1} of {totalQuestions}
        </Typography>

        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
          {currentQuestion.question}
        </Typography>

        <RadioGroup
          value={selectedAnswers[currentQuestionIndex] ?? ''}
          onChange={(e) =>
            handleAnswerSelect(currentQuestionIndex, parseInt(e.target.value))
          }
        >
          {currentQuestion.options.map((option, index) => (
            <FormControlLabel
              key={index}
              value={index}
              control={<Radio />}
              label={option}
              sx={{ mb: 1 }}
            />
          ))}
        </RadioGroup>
      </Paper>

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Button
          variant="outlined"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          Previous Question
        </Button>

        <Typography variant="body2" color="text.secondary">
          {Object.keys(selectedAnswers).length} / {totalQuestions} answered
        </Typography>

        {currentQuestionIndex < totalQuestions - 1 ? (
          <Button variant="contained" onClick={handleNext}>
            Next Question
          </Button>
        ) : (
          <Button
            variant="contained"
            color="success"
            onClick={handleSubmit}
            disabled={Object.keys(selectedAnswers).length < totalQuestions}
          >
            Submit Quiz
          </Button>
        )}
      </Stack>
    </Box>
  );
};

export default QuizComponent;
