# AI-Based Employee Performance Analytics & Recommendation System

Full-stack **MERN** application that lets HR/Admin manage employees, view analytics,
and generate AI-powered promotion / training recommendations via **OpenRouter**.

## Features
- JWT auth with bcrypt password hashing
- Role-based access (`admin`, `user`)
- Employee CRUD + search/filter/sort
- AI recommendations (promotion, training, feedback, ranking)
- Analytics dashboard (Recharts): ranking, departments, skills, experience
- Responsive Tailwind UI, toast notifications, protected routes
- Seed script for admin + sample employees

## Tech
React + Vite + Tailwind + Axios + React Router + Recharts • Node + Express • MongoDB Atlas + Mongoose • OpenRouter

---

## 1. Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (free tier works)
- OpenRouter API key — https://openrouter.ai/keys

## 2. Setup

```bash
# clone / unzip, then:
cd backend
cp .env.example .env       # fill MONGO_URI, JWT_SECRET, OPENROUTER_API_KEY
npm install
npm run seed               # creates admin@example.com / admin123 + samples
npm run dev                # http://localhost:5000
```

```bash
cd ../frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                # http://localhost:5173
```

### MongoDB URI
Paste your Atlas connection string into `backend/.env` as `MONGO_URI=...`.
Make sure your IP is whitelisted in Atlas → Network Access.

### OpenRouter API Key
Put it into `backend/.env` as `OPENROUTER_API_KEY=...`. The default model is
`openai/gpt-4o-mini` (configurable in `backend/controllers/aiController.js`).

### Seeding admin
```bash
cd backend && npm run seed
# Login → admin@example.com / admin123
```

---

## 3. API Reference

### Auth
| Method | Endpoint | Body |
|---|---|---|
| POST | `/api/auth/signup` | `{ name, email, password, role? }` |
| POST | `/api/auth/login`  | `{ email, password }` |

### Employees (all require `Authorization: Bearer <token>`)
| Method | Endpoint | Access |
|---|---|---|
| GET    | `/api/employees` | any user |
| GET    | `/api/employees/search?department=&name=&minScore=&sort=` | any user |
| GET    | `/api/employees/:id` | any user |
| POST   | `/api/employees` | admin |
| PUT    | `/api/employees/:id` | admin |
| DELETE | `/api/employees/:id` | admin |

Sample body:
```json
{
  "name": "Aman Verma",
  "email": "aman@gmail.com",
  "department": "Development",
  "skills": ["React", "Node.js", "MongoDB"],
  "performanceScore": 85,
  "experience": 3
}
```

### AI
| Method | Endpoint | Body | Access |
|---|---|---|---|
| POST | `/api/ai/recommend` | `{ employeeId }` | admin |

---

## 4. Environment Variables

`backend/.env`
```
PORT=5000
MONGO_URI=...
JWT_SECRET=...
OPENROUTER_API_KEY=...
CLIENT_URL=http://localhost:5173
```

`frontend/.env`
```
VITE_API_URL=http://localhost:5000/api
```

---

## 5. Render Deployment

### Backend (Web Service)
- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Env vars: `MONGO_URI`, `JWT_SECRET`, `OPENROUTER_API_KEY`, `CLIENT_URL`

### Frontend (Static Site)
- Root directory: `frontend`
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Env var: `VITE_API_URL=https://<your-backend>.onrender.com/api`
- Add SPA rewrite: `/*  →  /index.html  (rewrite, 200)`

After backend deploys, update `CLIENT_URL` to your frontend URL for CORS.

---

## 6. Test Cases Covered
1. Valid employee insert → 201 Created
2. Duplicate email → 400 with duplicate-key error
3. Missing performance score → 400 validation error
4. `GET /api/employees/search?department=Development` → filtered list
5. Valid login → JWT token returned
6. Invalid password → 401 Unauthorized
7. Protected route without token → 401 "Not authorized, no token"
8. Stored password is bcrypt hash (never plaintext)

---

## 7. Screenshots
_Add screenshots of Dashboard, Employees, Analytics, and AI Recommendation pages here._

---

## Project Structure
```
backend/
  config/db.js
  controllers/{auth,employee,ai}Controller.js
  middleware/{auth,error}Middleware.js
  models/{User,Employee}.js
  routes/{auth,employee,ai}Routes.js
  utils/generateToken.js
  seed/seedAdmin.js
  server.js
frontend/
  src/
    api/axios.js
    components/{Navbar,ProtectedRoute,EmployeeCard,Loader}.jsx
    context/AuthContext.jsx
    pages/{Login,Signup,Dashboard,EmployeeList,EmployeeForm,EmployeeDetails,AIRecommendation,Analytics}.jsx
    App.jsx, main.jsx, index.css
```
