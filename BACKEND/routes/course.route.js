import express from 'express';
import isAuthenticated from '../middelwares/isAuthenticated.js';
import { createCourse, createLecture, editCourse, getCourseById, getCourseLecture, getLectureById, removeLecture, editLecture, togglePublishCourse, getPublishedCourse, searchCourse } from '../controllers/course.controller.js';
import { getCreatorCourses } from '../controllers/course.controller.js';
import { get } from 'mongoose';
import upload from '../utils/multer.js';

// Creates a new router instance
const router = express.Router();

// Defines the route for creating a course, protected by the isAuthenticated middleware
router.route('/')
  .post(isAuthenticated, createCourse);

//Define the route to search any of the courses available
router.route('/search')
  .get(isAuthenticated, searchCourse);

router.route('/published-courses')
  .get(getPublishedCourse);

// Defines the route for getting courses created by the authenticated user, protected by the isAuthenticated middleware
router.route('/')
  .get(isAuthenticated, getCreatorCourses);

// Defines the route for editing a course, protected by the isAuthenticated middleware and using multer for file upload
router.route('/:courseId')
  .put(isAuthenticated, upload.single('courseThumbnail'), editCourse);

// Defines the route for getting a course by its ID, protected by the isAuthenticated middleware
router.route('/:courseId')
  .get(isAuthenticated, getCourseById);

//Defines the route for posting a lecture for a particular course
router.route('/:courseId/lecture')
      .post(isAuthenticated, createLecture);

//Defines the route for getting the lectures from a particular course
router.route('/:courseId/lecture')
      .get(isAuthenticated, getCourseLecture);

//Defines the route to edit the lecture of the associated course
router.route("/:courseId/lecture/:lectureId").post(isAuthenticated, editLecture);

//Defines the route to remove the lecture based on the lecture id
router.route("/lecture/:lectureId").delete(isAuthenticated, removeLecture);

//Defines the route to get a lecture by its unique ID
router.route("/lecture/:lectureId").get(isAuthenticated, getLectureById);

//Defines the route to publish or unpublish a course
router.route("/:courseId").patch(isAuthenticated, togglePublishCourse);


export default router;