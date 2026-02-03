interface ChuckJokes {
    id: string; 
    value: string;
}

type CategoryList = string[];
type Button = HTMLButtonElement | null;

const urlRandom: string = `https://api.chucknorris.io/jokes/random`;
const urlCategory: string = `https://api.chucknorris.io/jokes/categories`;
const inputJoke: HTMLInputElement | null = document.querySelector("#joke");
const btnPrev: Button = document.querySelector("#previous");
const btnNext: Button = document.querySelector("#next");
const btnCategory: Button = document.querySelector("#categorie_search");
const selectCategories: HTMLSelectElement | null = document.querySelector("#categorie_choice");

let historyList: ChuckJokes[] = []; 
let indexCurrent: number = -1;

async function getAndDisplay<T>(url: string): Promise<T | undefined> {
    try {
        const response: Response = await fetch(url);
        if (!response.ok) throw new Error("Erreur lors de la récupération des données");

        const data = await response.json(); 
        if (inputJoke) inputJoke.value = data.value;

        return data;
    } catch (err) {
        console.error("Erreur lors du chargement :", err);
        return undefined;
    }
}

function updatePrevBtn() {
    if (btnPrev) {
        btnPrev.style.visibility = indexCurrent <= 0 ? "hidden" : "visible";
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    
    const [randomJoke, categories] = await Promise.all([
        getAndDisplay<ChuckJokes>(urlRandom),
        getAndDisplay<CategoryList>(urlCategory),
    ]);

    if (randomJoke && inputJoke) {
        inputJoke.value = randomJoke.value;
        historyList.push(randomJoke);
        indexCurrent = 0;
        updatePrevBtn();
    }

    if (categories && selectCategories) {
        const fragment = document.createDocumentFragment();

        categories.forEach((category) => {
            const option = document.createElement("option");
            option.value = category;
            option.textContent = category;
            fragment.appendChild(option);
        });

        selectCategories.appendChild(fragment);
    }
});

btnCategory?.addEventListener("click", async () => {

    const selectedCategory = selectCategories?.value;

    if (selectedCategory !== "") {
        const urlByCategory: string = `https://api.chucknorris.io/jokes/random?category=${selectedCategory}`;

        const data3 = await getAndDisplay<ChuckJokes>(urlByCategory);

        if (data3 && inputJoke) {
            inputJoke.value = data3.value;
            historyList.push(data3);
            indexCurrent = historyList.length - 1;
            updatePrevBtn();
        }
    } else {
        btnCategory.disabled = true;
    }
});

btnNext?.addEventListener("click", async () => {
    if (indexCurrent < historyList.length - 1) {
        indexCurrent++;
        const currentJoke = historyList[indexCurrent];
        if (inputJoke) inputJoke.value = currentJoke.value;
    } else {
        const data = await getAndDisplay<ChuckJokes>(urlRandom);
        if (data) {
            historyList.push(data);
            indexCurrent++;
        }
        if (inputJoke && data) inputJoke.value = data.value;
    }
    updatePrevBtn();
});

btnPrev?.addEventListener("click", async () => {
    if (indexCurrent > 0) {
        indexCurrent--;
        const prevJoke = historyList[indexCurrent];
        if (inputJoke) inputJoke.value = prevJoke.value;
        //const urlById = `https://api.chucknorris.io/jokes/${id}`;
        //await getAndDisplay(urlById);
    }
    updatePrevBtn();
});

