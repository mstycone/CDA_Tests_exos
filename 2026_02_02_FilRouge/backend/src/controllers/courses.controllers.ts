import { Request, Response } from "express";
import Course from "../types/courses.types.js";

export class CoursesController {
    static getAll(_req: Request, res: Response): void {
        let courses: Course[] = [
            {
                title: "Bookies",
                image: "assets/courses_images/image 1.png",
                skills: [
                    "assets/skills_images/skill 1.png",
                    "assets/skills_images/skill 2.png",
                ],
                details: "Read digital book app",
                profilePicture: "assets/users_pictures/Ellipse 45.png",
            },
            {
                title: "BWallet",
                image: "assets/courses_images/image 2.png",
                skills: [
                    "assets/skills_images/skill 3.png",
                    "assets/skills_images/skill 4.png",
                ],
                details: "Business wallet",
                profilePicture: "assets/users_pictures/Ellipse 46.png",
            },

            {
                title: "Gojek",
                image: "assets/courses_images/image 3.png",
                skills: [
                    "assets/skills_images/skill 1.png",
                    "assets/skills_images/skill 4.png",
                ],
                details: "Home Screen gojek apps",
                profilePicture: "assets/users_pictures/Ellipse 45.png",
            },

            {
                title: "Bookies",
                image: "assets/courses_images/image 4.png",
                skills: [
                    "assets/skills_images/skill 1.png",
                    "assets/skills_images/skill 2.png",
                ],
                details: "Read digital book app",
                profilePicture: "assets/users_pictures/Ellipse 47.png",
            },

            {
                title: "Bookies",
                image: "assets/courses_images/image 5.png",
                skills: [
                    "assets/skills_images/skill 3.png",
                    "assets/skills_images/skill 4.png",
                ],
                details: "Business wallet",
                profilePicture: "assets/users_pictures/Ellipse 47.png",
            },
            {
                title: "Bookies",
                image: "assets/courses_images/image 6.png",
                skills: [
                    "assets/skills_images/skill 1.png",
                    "assets/skills_images/skill 4.png",
                ],
                details: "Home Screen gojek apps",
                profilePicture: "assets/users_pictures/Ellipse 46.png",
            },
            {
                title: "Gojek",
                image: "assets/courses_images/image 3.png",
                skills: [
                    "assets/skills_images/skill 2.png",
                    "assets/skills_images/skill 4.png",
                ],
                details: "Home Screen gojek apps",
                profilePicture: "assets/users_pictures/Ellipse 46.png",
            },
            {
                title: "BWallet",
                image: "assets/courses_images/image 4.png",
                skills: [
                    "assets/skills_images/skill 1.png",
                    "assets/skills_images/skill 3.png",
                ],
                details: "Home Screen gojek apps",
                profilePicture: "assets/users_pictures/Ellipse 45.png",
            },
        ];
        res.status(200).json(courses);
    }
}
