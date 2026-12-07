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

const sectionPlantes = document.querySelector("#sectionPlantes");

function afficherPlantes(){
    plants.forEach(plant => {
        let critique = false;
        if (plant.quantity <= 5){
            critique = true;
        } else {
            critique = false;
        }
        sectionPlantes.insertAdjacentHTML("beforeend",`
            <article class="m-2 min-w-[94%] max-h-[140vw] border border-1 bg-green-400 rounded-lg outline outline-white h-fit pb-2">
                <img src="${plant.image}" alt="${plant.scientificName}" class="rounded-t-lg justify-self-center min-w-full max-w-full max-h-[80vw] min-h-[80vw]">
                <div class="grid grid-cols-3 font-bold p-2 rounded-b-lg">
                    <span class="col-span-2">
                        <h3 class="text-xl underline decoration-1 underline-offset-2">${plant.name}</h3>
                        <p class="text-md font-normal"><i class="fa-solid fa-seedling"></i> ${plant.category}</p>
                        <p class="text-md font-normal"><i class="fa-solid fa-sun-plant-wilt"></i> ${plant.exposition}</p>
                        <p class="text-md font-normal"><i class="fa-solid fa-droplet"></i> ${plant.watering}</p>
                    </span>
                    <span class="flex flex-col items-center gap-1">
                        <p class="font-bold border border-white border-2 p-2 rounded-full w-fit bg-green-900 outline outline-1 outline-black text-white">${plant.price}DH</p>
                        <p class="underline pt-1">${plant.quantity} pièces</p>
                        ${critique ? `<span class="bg-red-700 text-white rounded-lg p-1 text-xs">Stock Critique</span>` : ""}
                    </span>
                    <span class="flex justify-around gap-4 col-span-3">
                        <button id="btnModifier" class="p-2 w-full bg-green-900 text-white font-bold border border-white border-2 rounded-lg mt-3 outline outline-2 outline-black hover:bg-green-600"><i class="fa-solid fa-pen"></i> Modifier</button>
                        <button id="btnSupprimer" class="p-2 w-full bg-green-900 text-white font-bold border border-white border-2 rounded-lg mt-3 outline outline-2 outline-black hover:bg-green-600"><i class="fa-solid fa-trash"></i> Supprimer</button>
                    </span>
                </div> 
            </article>
        `)
    });
}

function ajouterPlante(){
    const btnSubmit = document.querySelector("#btnSubmit");
    const formAjout = document.querySelector("#formAjout");
    const sectionForm = document.querySelector("#sectionForm");
    let data = [];
    
    btnSubmit.addEventListener("click", (e)=>{
        e.preventDefault();
        const formData = new FormData(formAjout);
        // console.log(Object.fromEntries(formData)); // delete
        data = Object.fromEntries(formData);
        data.quantity = Number(data.quantity);
        data.price = Number(data.price);
        // console.log(data); // delete
        plants.push(data);
        formAjout.reset();
        afficherPlantes();
        kpi();
        sectionForm.scrollIntoView({block : "end"});
        sauvegarder();
    })
}
}

// Calls
afficherPlantes();
kpi();

ajouterPlante();
