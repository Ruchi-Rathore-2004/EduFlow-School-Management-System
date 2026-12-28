# EduFlow — Smart School Management System

EduFlow is a modern MERN-based school management platform designed to simplify
academic administration and communication between administrators, teachers,
and students.

## ✨ Features

### 👨‍💼 Admin
- Manage students and teachers
- Create and manage classes and subjects
- Manage attendance and academic records
- View school-wide analytics
- Manage notices and schedules

### 👨‍🏫 Teacher
- Manage assigned classes
- Mark and manage student attendance
- Add and manage marks/results
- View student performance
- Manage timetable and academic information

### 👨‍🎓 Student
- View attendance
- View marks and performance
- View timetable
- Receive notifications
- Access academic information

### 🚀 Additional Features
- 🤖 EduFlow AI Assistant
- 👤 Profile editing
- 🔑 Forgot/reset password
- 🔍 Search and filtering
- 📊 Attendance analytics
- 📈 Student performance dashboard
- 📅 Calendar/timetable
- 🔔 Notifications
- 📄 Export attendance/results to PDF and Excel
- 🌓 Dark/light mode

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- Material UI
- Redux

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### AI
- NVIDIA AI API

## Backend authentication setup

Copy `backend/.env.example` to `backend/.env` and set `JWT_SECRET` to at least 32 random bytes. Generate one with `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` and keep it only in the ignored `.env` file or deployment secret manager. The backend refuses to start if the secret is missing or too short. Never commit `.env`.

In production configure `NODE_ENV=production`, `MONGO_URL`, `FRONTEND_URL` (the exact HTTPS frontend origin), and `JWT_SECRET`. Browser access tokens are stored in an HttpOnly cookie, paired with a signed CSRF token, and expire after one hour. Login endpoints have per-IP request limits. Development admin registration is rate-limited; production public admin registration is disabled in favor of one-time bootstrap. Production browser API calls use the same-origin Vercel proxy.

Demo access is provisioned by the backend when `DEMO_MODE_ENABLED=true`. Set `DEMO_SCHOOL_NAME`, `DEMO_ADMIN_EMAIL`, `DEMO_ADMIN_PASSWORD`, `DEMO_TEACHER_EMAIL`, `DEMO_TEACHER_PASSWORD`, `DEMO_STUDENT_NAME`, `DEMO_STUDENT_ROLL_NUM`, and `DEMO_STUDENT_PASSWORD` in the backend environment. Use dedicated demo emails and passwords with at least 12 characters; the backend hashes the passwords in MongoDB and keeps the values out of the frontend bundle. Startup creates or updates the isolated demo school, class, subject, and three demo users. The browser sends only the selected role to `/DemoLogin`, which uses the existing role login handlers and cookie authentication.

Password reset is unavailable until secure email delivery is configured; the login dialog tells users to contact their school administrator. Public admin registration is retained for new school onboarding and is rate-limited. The in-process rate limiter should be supplemented by an edge/shared limiter before scaling to multiple backend instances.

## Deployment configuration (Vercel, Render, MongoDB Atlas)

The Vercel project root is `frontend`. Use build command `npm run build` and output directory `build`. Production builds force `REACT_APP_BASE_URL=/api`, even if a local ignored `.env` contains a localhost URL. Vercel serves `frontend/api/[...path].js` as a same-origin proxy and reads the server-only `BACKEND_URL` value. Set Vercel environment variables `REACT_APP_BASE_URL=/api` and `BACKEND_URL`. Set `BACKEND_URL` to the Render HTTPS service origin, for example `https://eduflow-api.onrender.com`; do not prefix it with `/api` or add a path. Keep Vercel Fluid Compute enabled so its function can wait for a sleeping Render Free service.

The Render Blueprint is `render.yaml`. It uses root directory `backend`, build command `npm ci`, start command `npm start`, and health check `/health`. Render supplies `PORT`; the backend binds to it. Set `MONGO_URL` to the Atlas SRV connection string, `FRONTEND_URL` to the exact Vercel origin, `JWT_SECRET` to at least 32 random bytes, and `BOOTSTRAP_SECRET` to a separate random secret of at least 32 bytes. Set the demo variables listed above in Render, with unique demo emails and strong demo passwords. Set `NVIDIA_API_KEY` only if the chatbot provider is enabled. Keep secrets in Render/Vercel environment settings, never in source files. URL-encode special characters in Atlas credentials and allow the Render service to reach Atlas in the Atlas Network Access list. Render publishes the outbound CIDR ranges for each service in its dashboard; add those ranges to Atlas rather than opening access to all IPs.

In production, `POST /AdminReg` is disabled. Create the first admin once by sending `POST /AdminBootstrap` directly to the Render HTTPS service with header `X-Admin-Bootstrap-Key` set to the Render `BOOTSTRAP_SECRET`, plus JSON fields `name`, `email`, `password`, and `schoolName`. The endpoint is rate-limited, uses a MongoDB singleton claim to allow one successful bootstrap, recovers an abandoned claim after 15 minutes if no admin was created, and returns 409 after an admin exists or the claim is consumed. Use a secure HTTP client and do not put the header or password in shell history or project files. Remove `BOOTSTRAP_SECRET` from Render and redeploy after the first admin has been created. Admin signup links are hidden in the production UI; direct visits explain that onboarding is controlled.

The same-origin proxy forwards API paths without changing backend route names, sends cookies and CSRF headers to Render, and relays both `Set-Cookie` headers back to the Vercel origin. This makes browser cookies first-party in normal use while retaining the existing CSRF checks. The backend CORS allowlist remains the exact `FRONTEND_URL`; direct browser-to-Render API calls are not part of the production configuration.

The Free tiers have operational limits: Render Free services sleep after 15 minutes without traffic, can take about a minute to wake, and have ephemeral filesystems. The Vercel proxy is configured for a 300-second maximum duration; keep Fluid Compute enabled. Store persistent data only in Atlas, not on Render's local filesystem.

## 📁 Project Structure

```text
EduFlow/
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── package.json
│
└── README.md
