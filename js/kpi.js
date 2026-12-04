import { plants } from "./app.js";

export function kpi(){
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
        // console.log(qte); // delete
    });
    spanQte.textContent = `${qte}`;

    // Valeur total
    let val = 0;
    plants.forEach(plant => {
        val += plant.quantity * plant.price;
    });
    spanVal.textContent = `${val} DH`;
    
}