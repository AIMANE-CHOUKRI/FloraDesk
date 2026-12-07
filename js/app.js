import { getPlants } from "./api.js";
import { kpi } from "./kpi.js";
import { validerPlante } from "./validation.js";
import { rechercherMeteo } from "./meteo.js";

const plants = await getPlants();
const sectionPlantes = document.querySelector("#sectionPlantes");
const formAjout = document.querySelector("#formAjout");
const btnSubmit = document.querySelector("#btnSubmit");
const recherche = document.querySelector("#sectionSort input");
const categorie = document.querySelector("#selectCategorie");
const tri = document.querySelector("#sort");
let planteEnCours = null;

function afficherPlantes() {
    const texte = recherche.value.trim().toLowerCase();
    const choixCategorie = categorie.value;
    const affichage = [];

    plants.forEach(plante => {
        const nomCorrespond = plante.name.toLowerCase().includes(texte);
        const categorieCorrespond = choixCategorie === "Toutes les catégories" || plante.category === choixCategorie;
        if (nomCorrespond && categorieCorrespond) affichage.push(plante);
    });

    if (tri.value === "nom-asc") affichage.sort((a, b) => a.name.localeCompare(b.name));
    if (tri.value === "nom-desc") affichage.sort((a, b) => b.name.localeCompare(a.name));
    if (tri.value === "prix-asc") affichage.sort((a, b) => a.price - b.price);
    if (tri.value === "prix-desc") affichage.sort((a, b) => b.price - a.price);
    if (tri.value === "stock-asc") affichage.sort((a, b) => a.quantity - b.quantity);
    if (tri.value === "stock-desc") affichage.sort((a, b) => b.quantity - a.quantity);

    sectionPlantes.innerHTML = "";
    if (affichage.length === 0) {
        sectionPlantes.innerHTML = '<p class="p-6 text-center">Aucune plante trouvée.</p>';
    }

    affichage.forEach(plante => {
        const carte = document.createElement("article");
        carte.className = "m-2 min-w-[94%] md:min-w-[30%] md:max-w-[30%] border bg-green-400 rounded-lg outline outline-white h-fit pb-2";
        carte.innerHTML = `
            <img src="${plante.image || 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=600&q=80'}" alt="${plante.scientificName}" class="rounded-t-lg w-full h-56 object-cover">
            <div class="grid grid-cols-3 font-bold p-2">
                <span class="col-span-2"><h3 class="text-xl underline">${plante.name}</h3>
                    <p class="font-normal">${plante.scientificName}</p>
                    <p class="font-normal"><i class="fa-solid fa-seedling"></i> ${plante.category}</p>
                    <p class="font-normal"><i class="fa-solid fa-sun-plant-wilt"></i> ${plante.exposition}</p>
                    <p class="font-normal"><i class="fa-solid fa-droplet"></i> ${plante.watering}</p>
                </span>
                <span class="flex flex-col items-center gap-1">
                    <p class="border p-2 rounded-full bg-green-900 text-white">${plante.price} DH</p>
                    <p class="underline">${plante.quantity} pièces</p>
                    ${plante.quantity <= 5 ? '<span class="bg-red-700 text-white rounded-lg p-1 text-xs">Stock critique</span>' : ''}
                </span>
                <span class="flex gap-2 col-span-3">
                    <button data-action="edit" class="p-2 w-full bg-green-900 text-white rounded-lg mt-3"><i class="fa-solid fa-pen"></i> Modifier</button>
                    <button data-action="delete" class="p-2 w-full bg-green-900 text-white rounded-lg mt-3"><i class="fa-solid fa-trash"></i> Supprimer</button>
                </span>
            </div>`;
        carte.querySelector('[data-action="edit"]').addEventListener("click", () => {
            planteEnCours = plante;
            formAjout.elements.name.value = plante.name;
            formAjout.elements.scientificName.value = plante.scientificName;
            formAjout.elements.category.value = plante.category;
            formAjout.elements.exposition.value = plante.exposition;
            formAjout.elements.watering.value = plante.watering;
            formAjout.elements.quantity.value = plante.quantity;
            formAjout.elements.price.value = plante.price;
            formAjout.elements.image.value = plante.image || "";
            btnSubmit.textContent = "Enregistrer";
            formAjout.scrollIntoView({ behavior: "smooth", block: "center" });
        });
        carte.querySelector('[data-action="delete"]').addEventListener("click", () => {
            const confirmation = confirm("Voulez-vous supprimer cette plante ?");
            if (confirmation === true) {
                let index = 0;
                while (index < plants.length) {
                    if (plants[index].id === plante.id) {
                        plants.splice(index, 1);
                    }
                    index++;
                }
                actualiser();
            }
        });
        sectionPlantes.appendChild(carte);
    });
}

function actualiser() {
    afficherPlantes();
    kpi(plants);
}

formAjout.addEventListener("submit", event => {
    event.preventDefault();
    const donnees = {
        name: formAjout.elements.name.value.trim(),
        scientificName: formAjout.elements.scientificName.value.trim(),
        category: formAjout.elements.category.value,
        exposition: formAjout.elements.exposition.value,
        watering: formAjout.elements.watering.value,
        quantity: Number(formAjout.elements.quantity.value),
        price: Number(formAjout.elements.price.value),
        image: formAjout.elements.image.value.trim()
    };
    if (!validerPlante(donnees)) return;
    if (planteEnCours !== null) {
        planteEnCours.name = donnees.name;
        planteEnCours.scientificName = donnees.scientificName;
        planteEnCours.category = donnees.category;
        planteEnCours.exposition = donnees.exposition;
        planteEnCours.watering = donnees.watering;
        planteEnCours.quantity = donnees.quantity;
        planteEnCours.price = donnees.price;
        planteEnCours.image = donnees.image;
        planteEnCours = null;
        btnSubmit.textContent = "Ajouter";
    } else {
        donnees.id = `plt-${Date.now()}`;
        plants.push(donnees);
    }
    formAjout.reset();
    actualiser();
});

recherche.addEventListener("input", afficherPlantes);
document.querySelector("#btnSearch").addEventListener("click", afficherPlantes);
categorie.addEventListener("change", afficherPlantes);
tri.addEventListener("change", afficherPlantes);
document.querySelector("#btnMeteo").addEventListener("click", rechercherMeteo);

actualiser();

