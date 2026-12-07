export function kpi(plants) {
    let references = 0;
    let quantite = 0;
    let valeur = 0;
    for (let i = 0; i < plants.length; i++) {
        const plante = plants[i];
        if (plante.quantity > 0) references++;
        quantite += plante.quantity;
        valeur += plante.quantity * plante.price;
    }
    document.querySelector("#spanRef").textContent = references;
    document.querySelector("#spanQte").textContent = quantite;
    document.querySelector("#spanVal").textContent = `${valeur} DH`;
}
