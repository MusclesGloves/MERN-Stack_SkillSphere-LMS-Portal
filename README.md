# ✅ SkillSphere LMS Portal

A full-stack Learning Management System (LMS) built using the **MERN stack** (MongoDB, Express, React, Node.js), designed for managing users, courses, assignments, quizzes, and student progress in an intuitive and scalable way.

---

## 🌟 Features

- 🔐 **Authentication & Roles**
  - JWT-based authentication
  - Role-based access: Admin, Instructor, Student

- 📚 **Course Management**
  - Add/edit/delete courses, modules, and lessons
  - Upload video, PDFs, and assignments

- 🎓 **Student Interaction**
  - Enroll in courses
  - Watch lessons, complete quizzes, submit assignments

- 📊 **Progress Tracking**
  - Monitor completion, quiz scores
  - Instructor/admin grading and feedback

- 🛠️ **Admin Dashboard**
  - User and course management
  - Real-time metrics and data visibility

---

## 🧱 Project Structure

MERN-Stack_SkillSphere-LMS-Portal/
├── backend/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ ├── utils/
│ └── server.js
└── frontend/
├── public/
└── src/
├── components/
├── pages/
├── redux/ or context/
├── api/
└── App.js


---

## 🛠️ Tech Stack

- **Frontend:** React.js, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (with Mongoose)
- **Auth:** JWT
- **File Uploads:** Multer / AWS S3
- **UI Frameworks:** Tailwind / Bootstrap / CSS

---

## 🚀 Getting Started

### Prerequisites

- Node.js v14+
- MongoDB (local or Atlas)
- (Optional) AWS S3 credentials if using cloud uploads

### 🔧 Installation

```bash
# Clone the repo
git clone https://github.com/MusclesGloves/MERN-Stack_SkillSphere-LMS-Portal.git
cd MERN-Stack_SkillSphere-LMS-Portal

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```
### ⚙️ Environment Variables

- Create .env in backend:

PORT=5000
MONGO_URI=<your_mongo_db_uri>
JWT_SECRET=<your_jwt_secret>
JWT_EXPIRE=7d

# Optional for AWS S3
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_BUCKET_NAME=...


- Create .env in frontend:

REACT_APP_API_URL=http://localhost:5000/api

### 🧪 Run the App

# Backend
cd backend
npm run dev

# Frontend
cd ../frontend
npm start

### 🧩 Usage
1. Register/login as Admin, Instructor, or Student

2. Admin/Instructors create and manage courses

3. Students enroll in courses and complete lessons, assignments, and quizzes

4. Admins/Instructors review progress and grading

5. Dashboard displays student and system-wide insights
