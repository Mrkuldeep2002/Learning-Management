import express from "express";
import { getCourse, listCourses } from "../controllers/CourseController.js";


const router = express.Router();

router.get("/",listCourses);
router.get("/:courseId",getCourse);

export default router;  