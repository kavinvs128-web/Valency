# Learning About Chemistry - Backend (MongoDB)

## Setup

1. Install dependencies

- cd backend
- npm install

2. Configure env

- copy .env.example to .env
- update MONGODB_URI, JWT_SECRET, CORS_ORIGIN

3. Start server

- npm run dev

## Endpoints

- POST /api/auth/create
  Body: { fullName, username, password, confirmPassword, phone, email }

- POST /api/auth/signin
  Body: { email, password }

- GET /api/auth/me
  Header: Authorization: Bearer <token>

## AI tutor chat

- POST /api/ai/chat
  Header: Authorization: Bearer <token>
  Body: { message, history?, lessonId?, research? }
  30 questions per 15 minutes per signed-in user.

- GET /api/ai/focus?lessonId=mole
  Header: Authorization: Bearer <token>
  The student's own results in one lesson, from saved attempts: { attempts, averagePct, missedCount, missed }

- POST /api/ai/quiz
  Header: Authorization: Bearer <token>
  Body: { lessonId, avoid?, focus? }
  With `focus: true` the quiz practises questions the student last got wrong.
  Five multiple-choice questions from one lesson. 10 quizzes per 15 minutes per signed-in user.

The backend forwards the question to the separate Valency AI service, which must be running.
`VALENCY_AI_URL` defaults to http://127.0.0.1:8000. Before putting the AI service on a server, set the same
long random string as `VALENCY_AI_KEY` here and `AI_SERVICE_KEY` there.
