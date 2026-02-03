import { Router, Request, Response } from "express";
import { CoursesController } from "../controllers/courses.controllers.js";

const router = Router();

router.get('/courses', CoursesController.getAll);

export default router;
