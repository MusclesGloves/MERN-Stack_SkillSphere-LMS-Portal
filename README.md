# SkillSphere LMS

A course portal built with React, Express, Node.js and MongoDB. Instructors manage courses and lectures. Students find courses and keep track of the lessons they have finished.

![Course search and catalogue with four example courses](docs/preview.png)

*Local preview with sample courses, cover art and instructor names.*

## How a course works

1. An instructor creates a course, sets its details, uploads lectures and publishes it.
2. A student searches the catalogue, opens the course and previews the available lessons.
3. After enrolment, the student can open the course from My Learning and return to it later to check progress.

## Where to look in the code

| Task | Implementation |
| --- | --- |
| Create courses and manage lectures | [Course controller](BACKEND/controllers/course.controller.js) |
| Handle checkout and enrolment | [Purchase controller](BACKEND/controllers/coursePurchase.controller.js) |
| Record progress | [Progress controller](BACKEND/controllers/courseProgress.controller.js) |
| Display a student's course | [Course progress page](FRONTEND/src/pages/student/CourseProgress.jsx) |

The frontend uses React Router and Redux Toolkit Query. The API uses Express and Mongoose. Media uploads use Cloudinary. Checkout uses Stripe.

## Run locally

Use a recent Node.js LTS release, npm and a development MongoDB database. Run the API and web app in separate terminals.

Create a local `BACKEND/.env` with the following settings. Use your own development credentials and Stripe test keys. Keep the file out of Git.

```dotenv
PORT=8080
MONGO_URI=
SECRET_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
STRIPE_SECRET_KEY=
WEBHOOK_ENDPOINT_SECRET=
```

### API

```sh
cd BACKEND
npm install
npm run dev
```

### Web app

```sh
cd FRONTEND
npm install
npm run dev
```

Open [the local app](http://localhost:5173). The frontend expects the API at `http://localhost:8080/api/v1`. Uploading media and testing checkout require their respective services to be configured.
