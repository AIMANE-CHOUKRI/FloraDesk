import { getPlants } from "./api.js";

const plants = await getPlants();

function afficherPlantes(){
    const sectionPlantes = document.querySelector("#sectionPlantes");
    plants.forEach(plant => {
        let critique = false;
        if (plant.quantity <= 5){
            critique = true;
        } else {
            critique = false;
        }
        sectionPlantes.insertAdjacentHTML("beforeend",`
            <article class="m-2 w-fit border border-1 bg-green-400 rounded-lg outline outline-white h-fit pb-2">
                    <img src="${plant.image}" alt="${plant.scientificName}" class="rounded-t-lg">
                    <header class="grid grid-cols-3 font-bold p-2 rounded-b-lg">
                        <span class="col-span-2">
                            <h3 class="text-xl underline decoration-1 underline-offset-2">${plant.name}</h3>
                            <p class="text-md font-normal"><i class="fa-solid fa-seedling"></i> ${plant.category}</p>
                            <p class="text-md font-normal"><i class="fa-solid fa-sun-plant-wilt"></i> ${plant.exposition}</p>
                            <p class="text-md font-normal"><i class="fa-solid fa-droplet"></i> ${plant.watering}</p>
                        </span>
                        <span class="flex flex-col items-center gap-1">
                            <p class="font-bolder border border-white border-2 p-2 rounded-full w-fit bg-green-900 outline outline-1 outline-black text-white">${plant.price}DH</p>
                            <p class="underline pt-1">${plant.quantity} pièces</p>
                            ${critique ? `<span class="bg-red-700 text-white rounded-lg p-1 text-xs">Stock Critique</span>` : ""}
                        </span>
                        <span class="flex justify-around gap-4 col-span-3">
                            <button class="p-2 w-full bg-green-900 text-white font-bolder border border-white border-2 rounded-lg mt-3 outline outline-2 outline-black hover:bg-green-600"><i class="fa-solid fa-pen"></i> Modifier</button>
                            <button class="p-2 w-full bg-green-900 text-white font-bolder border border-white border-2 rounded-lg mt-3 outline outline-2 outline-black hover:bg-green-600"><i class="fa-solid fa-trash"></i> Supprimer</button>
                        </span>
                    </header> 
                </article>
        `)
    });
}

function kpi(){
    const spanRef = document.querySelector("#spanRef");
    const spanQte = document.querySelector("#spanQte");
    const spanVal = document.querySelector("#spanVal");

    // Total références
    let ref = 0;
    plants.forEach(plant => {
        if(plant.quantity > 0){
            ref += 1;
        }
    });
    spanRef.textContent = `${ref}`;

    // Quantité globale
    let qte = 0;
    plants.forEach(plant => {
        qte += plant.quantity;
    });
    spanQte.textContent = `${qte}`;

    // Valeur total
    let val = 0;
    plants.forEach(plant => {
        val += plant.quantity * plant.price;
    });
    spanVal.textContent = `${val} DH`;
    
}

// Calls
afficherPlantes();
kpi();

