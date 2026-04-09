# 🚀 Personal Portfolio Website

A full-stack portfolio website built with **HTML/CSS/JS**, **Node.js + Express**, and **MongoDB**.

---

## 📁 Folder Structure

```
portfolio/
├── backend/
│   ├── config/
│   │   ├── db.js          # MongoDB connection
│   │   └── mailer.js      # Nodemailer transporter
│   ├── controllers/
│   │   ├── profileController.js
│   │   ├── projectController.js
│   │   ├── skillController.js
│   │   └── contactController.js
│   ├── models/
│   │   ├── Profile.js
│   │   ├── Project.js
│   │   ├── Skill.js
│   │   └── Contact.js
│   ├── routes/
│   │   ├── profileRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── skillRoutes.js
│   │   └── contactRoutes.js
│   ├── middleware/         # (extendable)
│   ├── .env               # Environment variables
│   ├── server.js          # Express entry point
│   ├── seed.js            # Database seeder
│   └── package.json
└── frontend/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── app.js
    └── index.html
```

---

## ⚙️ Environment Variables (`backend/.env`)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
```

> **Gmail App Password:** Go to Google Account → Security → 2-Step Verification → App Passwords → generate one for "Mail".

---

## 🛠️ Local Setup

### Prerequisites
- Node.js v16+
- MongoDB running locally OR a MongoDB Atlas URI

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
Edit `backend/.env` with your real MongoDB URI and Gmail credentials.

### 3. Seed the Database (sample data)
```bash
npm run seed
```

### 4. Start the Backend
```bash
npm run dev     # development (nodemon)
# or
npm start       # production
```

Backend runs at: `http://localhost:5000`

### 5. Open the Frontend
Simply open `frontend/index.html` in your browser, or serve it with:
```bash
npx serve frontend
# or
npx live-server frontend
```

---

## 🔌 API Endpoints

| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| GET    | /api/profile    | Get portfolio profile    |
| GET    | /api/projects   | Get all projects         |
| GET    | /api/skills     | Get all skills           |
| POST   | /api/contact    | Submit contact message   |

### POST /api/contact — Request Body
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to work with you!"
}
```

---

## 🚀 Deployment

### Backend — Deploy to Render / Railway / Heroku
1. Push `backend/` to a GitHub repo
2. Create a new Web Service on [Render](https://render.com)
3. Set **Build Command:** `npm install`
4. Set **Start Command:** `npm start`
5. Add environment variables in the dashboard

### Frontend — Deploy to Netlify / Vercel / GitHub Pages
1. Update `API_BASE` in `frontend/js/app.js` to your deployed backend URL
2. Drag & drop the `frontend/` folder on [Netlify](https://netlify.com)
   — or push to GitHub and connect to Vercel/Netlify

---

## 🔒 Security Notes
- Never commit `.env` — it's listed in `.gitignore`
- Use Gmail App Passwords (not your real password)
- For production, add rate limiting (`express-rate-limit`) and a helmet middleware
