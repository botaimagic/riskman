import axios from 'axios';
import { Course, CourseSummary, UserProgress } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const courseApi = {
  // Get all courses
  getCourses: async (): Promise<CourseSummary[]> => {
    const response = await axios.get(`${API_BASE_URL}/courses`);
    return response.data;
  },

  // Get specific course
  getCourse: async (courseId: string): Promise<Course> => {
    const response = await axios.get(`${API_BASE_URL}/courses/${courseId}`);
    return response.data;
  },

  // Get user progress
  getProgress: async (userId: string, courseId: string): Promise<UserProgress> => {
    const response = await axios.get(`${API_BASE_URL}/progress/${userId}/${courseId}`);
    return response.data;
  },

  // Update progress
  updateProgress: async (
    userId: string,
    courseId: string,
    lessonId: string,
    chapterId: string
  ): Promise<UserProgress> => {
    const response = await axios.post(
      `${API_BASE_URL}/progress/${userId}/${courseId}`,
      { lessonId, chapterId }
    );
    return response.data;
  }
};
