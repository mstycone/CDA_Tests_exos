//url pour la generation aleatoire de blague
const urlRandom = `https://api.chucknorris.io/jokes/random`;
const urlCategory = `https://api.chucknorris.io/jokes/categories`;
const inputJoke = document.querySelector("#joke");
const btnPrev = document.querySelector("#previous");
const btnNext = document.querySelector("#next");
const selectCategories = document.querySelector("#categorie_choice");
const btnCategory = document.querySelector("#categorie_search");

let historyList = []; //Objet pour stocker les blagues affichées
let indexCurrent = -1;

//Fonction pour afficher la blague avec l'ID
async function getAndDisplay(url) {
    try {
        //try/catch sécurité pour le réseau
        const response = await fetch(url);
        //!response.ok = sécrutié pour serveur fetch ne considère par errors 404 ou 500 comme fatale
        if (!response.ok)
            throw new Error("Erreur lors de la récupération des données");

        const data = await response.json(); //Oublie du 'await' = undefined ATTENTION aux détails
        inputJoke.value = data.value;

        return data;
    } catch (err) {
        //s'active uniquement si la requête ne peut même pas aboutir.
        console.error("Erreur lors du chargement :", err);
    }
}

//Enlever bouton prev
function updatePrevBtn() {
    btnPrev.style.visibility = indexCurrent <= 0 ? "hidden" : "visible";
    //Idem mais plus lourd (pas optimisé)
    // indexCurrent <= 0 ? btnPrev.style.visibility = "hidden" : btnPrev.style.visibility = "visible";
}

/*  1ère version non optimisé 
document.addEventListener("DOMContentLoaded", async () => {
    const data = await getAndDisplay(urlRandom);
    historyList.push(data.id);
    indexCurrent = 0;
    updatePrevBtn();
});

document.addEventListener("DOMContentLoaded", async () => {
    const data2 = await getAndDisplay(urlCategory);
    
    data2.forEach((category) => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        selectCategories.appendChild(option);
    });
});
*/

//Version plus optimisé
document.addEventListener("DOMContentLoaded", async () => {

    //Lancer même temps = optimisation de temps 
    const [randomJoke, categories] = await Promise.all([
        getAndDisplay(urlRandom),
        getAndDisplay(urlCategory),
    ]);

    if (randomJoke) {
        inputJoke.value = randomJoke.value;
        historyList.push(randomJoke);
        indexCurrent = 0;
        updatePrevBtn();
    }

    if (categories) {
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

//Recherche de categorie
btnCategory.addEventListener("click", async (e) => {
    e.preventDefault();
    const selectedCategory = selectCategories.value;

    if (selectedCategory !== "") {
        const urlByCategory = `https://api.chucknorris.io/jokes/random?category=${selectedCategory}`;

        const data3 = await getAndDisplay(urlByCategory);

        if (data3) {
            inputJoke.value = data3.value;
            historyList.push(data3);
            indexCurrent = historyList.length - 1;
            updatePrevBtn();
        }
    } else {
        btnCategory.disabled = true;
    }
});

//Bouton Next

btnNext.addEventListener("click", async () => {
    if (indexCurrent < historyList.length - 1) {
        indexCurrent++;
        const id = historyList[indexCurrent];
        const urlById = `https://api.chucknorris.io/jokes/${id}`;
        await getAndDisplay(urlById);
    } else {
        const data = await getAndDisplay(urlRandom);
        historyList.push(data.id);
        indexCurrent++;
    }
    updatePrevBtn();
});

//Bouton Prev
btnPrev.addEventListener("click", async () => {
    if (indexCurrent > 0) {
        indexCurrent--;
        const id = historyList[indexCurrent];
        const urlById = `https://api.chucknorris.io/jokes/${id}`;
        await getAndDisplay(urlById);
    }
    updatePrevBtn();
});


/*
Optimisation JS (Initialisation)
1. Promise.all() : Le parallélisme
Une méthode qui prend un tableau de promesses (plusieurs fetch) et attend qu'elles soient toutes 
terminées.

Pourquoi l'utiliser ? Au lieu de faire la queue (séquentiel), les requêtes partent en même temps.

Le gain : Tu gagnes un temps précieux au chargement de la page. Si tu as 5 requêtes, 
ta page charge à la vitesse de la requête la plus lente, au lieu de faire la somme de toutes.

Syntaxe : await Promise.all([appel1, appel2]).

2. La Destructuration de tableau : La clarté
C'est quoi ? Une façon d'extraire des valeurs d'un tableau directement dans des variables.

Avant : 
const resultats = await Promise.all([...]); 
const blague = resultats[0]; 
const categories = resultats[1];

Après (Destructuration) : 
const [blague, categories] = await Promise.all([...]);

Le gain : Moins de lignes de code, pas d'index [0] ou [1] qui portent à confusion, et 
on sait tout de suite ce que contient chaque variable.

3. DocumentFragment : L'efficacité du DOM
C'est quoi ? Une "boîte invisible" ou un "DOM virtuel" léger.

Le problème sans fragment : Chaque fois que tu fais appendChild sur ton <select>, 
le navigateur doit "redessiner" (Reflow/Repaint) une partie de la page. 
Si tu as 20 catégories, il redessine 20 fois. C'est lourd.

La solution :

Tu crées le fragment : const fragment = document.createDocumentFragment();.

Tu ajoutes tes 20 options dans le fragment (c'est instantané car le fragment n'est pas encore 
sur l'écran).

Tu ajoutes le fragment une seule fois dans ton <select>.

Le gain : Le navigateur ne redessine la page qu'une seule fois. C'est beaucoup plus fluide pour
l'utilisateur, surtout sur mobile.

Le Promise.all associé à la destructuration permet de figer les types dès l'entrée des données. 
Ça transforme ton code d'une "soupe de données" (JS) en une "structure organisée" (TS) où 
chaque variable sait exactement ce qu'elle a le droit de faire ou non.
*/
