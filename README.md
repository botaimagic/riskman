# RiskMan - Risk Management Training Platform

A comprehensive risk management course application with progress tracking, built with React, TypeScript, Material-UI, and Node.js.

## Features

- **Comprehensive Risk Management Course**: 4 chapters covering risk fundamentals, assessment, mitigation, and monitoring
- **Interactive Progress Tracking**: Real-time progress bars showing overall and chapter-level completion
- **Quiz System**: Interactive quizzes with instant feedback and explanations
- **Responsive Design**: Beautiful Material-UI interface that works on all devices
- **Structured Learning Path**: Organized chapters and lessons with clear navigation
- **Course Completion Tracking**: Track which lessons and chapters you've completed

## Course Content

### Chapter 1: Introduction to Risk Management
- What is Risk Management?
- Types of Organizational Risks
- The Risk Management Framework

### Chapter 2: Risk Identification and Assessment
- Risk Identification Techniques
- Risk Assessment Methodologies
- Interactive Quiz

### Chapter 3: Risk Response and Mitigation
- Risk Response Strategies
- Implementing Risk Controls
- Risk Mitigation Case Studies

### Chapter 4: Monitoring and Continuous Improvement
- Risk Monitoring and Reporting
- Risk Culture and Governance
- Final Assessment

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Material-UI (MUI)** for UI components
- **React Router** for navigation
- **Axios** for API communication

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **RESTful API** architecture
- In-memory data storage (easily replaceable with database)

## Project Structure

```
riskman/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── ChapterList.tsx
│   │   │   ├── LessonViewer.tsx
│   │   │   └── QuizComponent.tsx
│   │   ├── pages/           # Page components
│   │   │   ├── HomePage.tsx
│   │   │   └── CoursePage.tsx
│   │   ├── services/        # API services
│   │   │   └── api.ts
│   │   ├── types/           # TypeScript type definitions
│   │   │   └── index.ts
│   │   ├── App.tsx          # Main app component
│   │   └── index.tsx        # App entry point
│   └── package.json
│
├── backend/                  # Node.js backend API
│   ├── src/
│   │   ├── data/            # Data layer
│   │   │   ├── courseData.ts      # Course content
│   │   │   └── progressData.ts    # Progress tracking
│   │   ├── types/           # TypeScript types
│   │   │   └── index.ts
│   │   └── server.ts        # Express server
│   └── package.json
│
└── package.json              # Root package.json for scripts
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd riskman
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   This will install dependencies for the root, frontend, and backend.

### Running the Application

#### Option 1: Run Both Frontend and Backend Together (Recommended)

```bash
npm run dev
```

This starts both the backend server (port 5000) and frontend dev server (port 3000) concurrently.

#### Option 2: Run Frontend and Backend Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
The backend API will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
The frontend will run on `http://localhost:3000`

### Building for Production

**Build the frontend:**
```bash
npm run build
```

This creates an optimized production build in `frontend/build/`.

**Run the backend in production:**
```bash
cd backend
npm run build
npm start
```

## API Endpoints

### Courses

- `GET /api/courses` - Get all courses
- `GET /api/courses/:courseId` - Get specific course details
- `GET /api/courses/:courseId/chapters/:chapterId/lessons/:lessonId` - Get specific lesson

### Progress Tracking

- `GET /api/progress/:userId/:courseId` - Get user progress for a course
- `POST /api/progress/:userId/:courseId` - Update user progress
  - Body: `{ "lessonId": "lesson-1-1", "chapterId": "chapter-1" }`

### Health Check

- `GET /health` - Server health check

## Usage Guide

1. **Browse Courses**: The home page displays available courses with details
2. **Start a Course**: Click "Start Learning" on any course card
3. **Navigate Lessons**: Use the chapter list on the left to select lessons
4. **Complete Lessons**: Read the content and click "Mark as Complete"
5. **Take Quizzes**: Answer all questions and submit to proceed
6. **Track Progress**: View your overall and chapter progress at the top
7. **Navigate**: Use Previous/Next buttons to move through lessons

## Development

### Frontend Development

The frontend uses Create React App with TypeScript. Key files:

- `src/App.tsx` - Main app with routing
- `src/pages/` - Page components
- `src/components/` - Reusable components
- `src/services/api.ts` - API integration

### Backend Development

The backend is a simple Express server with TypeScript:

- `src/server.ts` - Express server setup and routes
- `src/data/courseData.ts` - Course content (modify to add/change courses)
- `src/data/progressData.ts` - Progress tracking logic

### Adding New Content

To add or modify course content, edit `backend/src/data/courseData.ts`. The structure supports:

- Multiple courses
- Chapters with multiple lessons
- Different lesson types (text, video, quiz, interactive)
- Quizzes with multiple questions

### Database Integration

Currently, user progress is stored in memory. To integrate a database:

1. Replace the `Map` in `backend/src/data/progressData.ts` with database queries
2. Implement the same interface: `getProgress`, `updateProgress`, `calculateProgress`
3. Add database connection configuration

## Environment Variables

### Backend (.env)

```env
PORT=5000
NODE_ENV=development
```

### Frontend

The frontend uses Create React App environment variables. To change the API URL:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Database integration (PostgreSQL, MongoDB)
- [ ] Video lesson support
- [ ] Certificates upon course completion
- [ ] Multiple course support
- [ ] Admin panel for content management
- [ ] Social features (discussions, comments)
- [ ] Analytics and reporting
- [ ] Mobile app version

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue in the repository.

---

Built with React, TypeScript, Material-UI, and Node.js
