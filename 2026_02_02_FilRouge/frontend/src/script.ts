//import { courses } from "./data.js";
import Course from "./types/courses.types";

const mainSection: HTMLElement = document.querySelector(".articleSection")!;

function createNewElement(
    type: string,
    classList: string,
    parent: any,
): HTMLElement {
    const element: HTMLElement = document.createElement(type);
    element.classList.add(...classList.split(" "));
    parent.appendChild(element);
    return element;
}

function checkScreen(article: HTMLElement, i: number): void {
    if (i > 2 && i <= 3) {
        article.classList.add("hidden", "md:block", "md:mb-0");
    } else if (i > 3 && i <= 5) {
        article.classList.add("hidden", "xl:block", "xl:mb-0");
    } else if (i >= 6) {
        article.classList.add("hidden");
    }
}

function createNewImg(
    type: string,
    classList: string,
    attribute: string,
    altText: string,
    parent: HTMLElement,
): HTMLElement {
    const element: HTMLElement = createNewElement(type, classList, parent);
    element.setAttribute("src", attribute);
    element.setAttribute("alt", altText);
    return element;
}

function createNewText(
    type: string,
    classList: string,
    text: string,
    parent: any,
): HTMLElement {
    const element: HTMLElement = createNewElement(type, classList, parent);
    element.innerText = text;
    return element;
}

async function RenderCourses(): Promise<void> {
    try {
        const response: Response = await fetch("http://localhost:3000/courses");
        if (!response.ok) throw new Error('Erreur lors de la récupération de la liste de courses');

        const courses: Course[] = await response.json();

        console.log(courses);

        //Création de la div contenant tous les cours
        const divArticles: HTMLElement = createNewElement(
            "div",
            "articles mt-15 md:grid md:grid-rows-2 md:grid-cols-2 md:gap-4 xl:grid-cols-3",
            mainSection,
        );
        //Création des différents éléments
        courses.forEach((course, i: number) => {
            //Création de la balise article
            const article: HTMLElement = createNewElement(
                "article",
                "article border-2 border-dashed border-[#E5E5E5] rounded-2xl px-3 pt-3 pb-4 mb-4 relative",
                divArticles,
            );
            checkScreen(article, i);
            //Création de la div contentant l'image du cours
            const divArticle: HTMLElement = createNewElement(
                "div",
                "divArticle relative w-full max-w-full",
                article,
            );
            //Création de l'image du cours
            createNewImg(
                "img",
                "mainImgArticle w-full",
                course.image,
                "course_pic",
                divArticle,
            );
            //Création de la div contenant les 2 images de skill
            const divSkills = createNewElement(
                "div",
                "divSkills flex gap-2 absolute top-3 right-3",
                divArticle,
            );
            //Création des images de skills
            for (const skill of course.skills) {
                createNewImg(
                    "img",
                    "imgSkill w-8 h-8",
                    skill,
                    "skill",
                    divSkills,
                );
            }
            // Création de la div contenant les éléments de texte + photo profil
            const divDetails: HTMLElement = createNewElement(
                "div",
                "divDetails grid grid-rows-2 grid-cols-[2fr_1fr] items-center m-2",
                divArticle,
            );
            // Création du titre h2
            createNewText(
                "h2",
                "h2Course row-start-1 col-start-1 text-lg font-medium",
                course.title,
                divDetails,
            );
            // Création du p
            createNewText(
                "p",
                "row-start-2 col-start-1 text-sm",
                course.details,
                divDetails,
            );
            // Création de l'image de profil
            createNewImg(
                "img",
                "row-span-2 col-start-2 justify-self-end self-center w-10 h-10",
                course.profilePicture,
                "profile_picture",
                divDetails,
            );
        });
        //Création du bouton Load More:
        createNewText(
            "button",
            "load_more border border-solid border-[#EF5DA8] px-7 py-2 rounded-full text-sm flex m-auto mt-6 xl:col-start-2 md:col-start-0 md:col-end-2 md:text-center",
            "Load More",
            mainSection,
        );

        const toggleButton: HTMLElement = document.querySelector(".load_more")!;
        const allArticles: any =
            document.querySelectorAll<HTMLElement>(".article")!;
        toggleButton.addEventListener("click", () => {
            const isLoadMore = toggleButton.classList.contains("load_more");
            if (isLoadMore) {
                allArticles.forEach((article: HTMLElement) => {
                    article.classList.remove("hidden");
                    modifyButton(
                        toggleButton,
                        "Load less",
                        "load_more",
                        "load_less",
                    );
                });
            } else {
                allArticles.forEach((article: HTMLElement, i: number) => {
                    checkScreen(article, i);
                });
                modifyButton(
                    toggleButton,
                    "Load more",
                    "load_more",
                    "load_more",
                );
            }
        });
    } catch (error) {
        console.error("Erreur lors de la récupération de la liste de courses: ", error);
    }
}

RenderCourses();

//Event Listener boutton burger
const burgerButton: HTMLElement = document.getElementById("burger_button")!;
const menus: HTMLElement = document.querySelector(".menu")!;
const menuList: NodeListOf<HTMLElement> =
    document.querySelectorAll<HTMLElement>(".menu_list")!;
burgerButton.addEventListener("click", () => {
    menus.classList.remove("hidden");
    menus.classList.add(
        "flex",
        "flex-col",
        "p-0",
        "m-0",
        "absolute",
        "top-2",
        "right-2",
        "justify-center",
        "gap-1",
        "bg-white",
    );
    menuList.forEach((list) => {
        list.classList.add(
            "py-3",
            "border",
            "border-solid",
            "border-[#EF5DA8]",
            "px-15",
            "rounded-xl",
        );
    });
});

const main: HTMLElement = document.querySelector("main")!;
main.addEventListener("click", () => {
    menus.classList.add("hidden");
    menus.classList.remove(
        "flex",
        "flex-col",
        "p-0",
        "m-0",
        "absolute",
        "top-2",
        "right-2",
        "justify-center",
        "gap-1",
        "bg-white",
    );
    menuList.forEach((list) => {
        list.classList.remove(
            "py-3",
            "border",
            "border-solid",
            "border-[#EF5DA8]",
            "px-15",
            "rounded-xl",
        );
    });
});

function modifyButton(
    item: HTMLElement,
    text: string,
    removedClass: string,
    addedClass: string,
) {
    item.innerText = text;
    item.classList.remove(removedClass);
    item.classList.add(addedClass);
}
