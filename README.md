# Chai Corner - Mini Social Post App

React + Node/Express + MongoDB. Signup/login, text/image posts, public feed with pagination, likes and comments.

## Run locally
**Backend**
```
cd backend
npm install
cp .env.example .env   # fill MONGO_URI and JWT_SECRET
npm run dev
```
**Frontend**
```
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open http://localhost:5173

## Deploy
- Database: MongoDB Atlas
- Backend: Render (root `backend`, build `npm install`, start `npm start`)
- Frontend: Vercel/Netlify (root `frontend`, build `npm run build`, output `dist`, env `VITE_API_URL`)
