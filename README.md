# Campus Flow

Student productivity platform: React + React Router + Axios + Context, with a mock REST API (json-server).

## Run
```bash
npm install
npm start        # runs the API (http://localhost:3001) and the app (http://localhost:5173)
```
Or in two terminals: `npm run api` and `npm run dev`.
The API address is in `.env` (`VITE_API_URL`); copy `.env.example` to `.env` if missing.
To use MockAPI.io instead, create `courses`, `tasks` and `profile` resources and change `VITE_API_URL`.

## Structure
```
db.json                 mock database (courses, tasks, profile)
src/
  api.js                shared Axios instance
  constants.js          statuses, priorities
  App.jsx / main.jsx    routes / entry
  context/ThemeContext  light-dark theme (Context)
  hooks/useFetch        GET + loading/error/refetch
  hooks/useTaskFilters  search + filters + sort (combined)
  components/           Layout, States, Modal (Portal), forms, TaskCard, FilterBar
  pages/                Dashboard, Courses, CourseDetails, Tasks, TaskDetails, Profile, NotFound
```

## Where each team member's work lives
1. Foundation + Profile: main.jsx, App.jsx, api.js, Layout.jsx, useFetch.js, Profile.jsx, NotFound.jsx, db.json
2. Courses: Courses.jsx, CourseForm.jsx, CourseDetails.jsx
3. Tasks List: Tasks.jsx, TaskCard.jsx, TaskForm.jsx, States.jsx, constants.js
4. Task Details + Filters: TaskDetails.jsx, useTaskFilters.js, FilterBar.jsx, index.css
5. Dashboard + Modal + Theme: Dashboard.jsx, Modal.jsx, ThemeContext.jsx
