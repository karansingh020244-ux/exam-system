# ⚡ ExamFlow — Online Examination System

A simple full-stack online examination system with a modern dark UI.

## 📁 Project Structure

```
exam-system/
├── server.js          ← Express + MongoDB backend
├── package.json
├── public/
│   └── index.html     ← Complete frontend (HTML + CSS + JS)
└── README.md
```

## 🚀 Setup (3 Steps)

### Step 1 — Install Node.js & MongoDB
- Node.js: https://nodejs.org (v18+ recommended)
- MongoDB Community: https://www.mongodb.com/try/download/community
  - Start MongoDB: `mongod` in terminal

### Step 2 — Install Dependencies
```bash
cd exam-system
npm install
```

### Step 3 — Run the Server
```bash
npm start
```
Open → **http://localhost:3000**

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 🏠 Home | Dashboard with stats & exam list |
| 📋 Exams | Browse and start exams |
| ❓ Questions | Question bank management |
| 📊 Results | All student scores |
| ⚙️ Admin | Create exams & add questions |

## 🎯 How to Use

### As Admin:
1. Go to **Admin** tab
2. Add questions (right panel) — enter text, 4 options, mark correct answer
3. Create exam (left panel) — give title, select questions, set duration
4. Exam appears on Home & Exams page

### As Student:
1. Go to **Exams** tab
2. Click **Start Exam**
3. Enter your name → attempt all questions
4. Click **Submit** → see your score & grade

---

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JS (no frameworks!)
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose

## 📡 API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/questions | Get all questions |
| POST | /api/questions | Add question |
| DELETE | /api/questions/:id | Delete question |
| GET | /api/exams | Get all exams |
| GET | /api/exams/:id | Get exam with questions |
| POST | /api/exams | Create exam |
| DELETE | /api/exams/:id | Delete exam |
| GET | /api/results | Get all results |
| POST | /api/results | Submit exam & save result |
