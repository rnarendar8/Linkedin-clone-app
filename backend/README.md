# Backend (Express + MongoDB)

## Setup
1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies:
   ```
   cd backend
   npm install
   ```
3. Run:
   ```
   npm run dev
   ```
   (requires nodemon) or `node server.js`

## Endpoints
- POST /api/auth/signup  { name, email, password }
- POST /api/auth/login   { email, password } -> { token }
- GET  /api/posts        (auth optional) -> list posts
- POST /api/posts        (auth required)  -> create post { text }

