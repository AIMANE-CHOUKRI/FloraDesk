export async function rechercherMeteo() {
    const ville = document.querySelector("#villeMeteo").value.trim();
    const message = document.querySelector("#messageMeteo");
    const resultat = document.querySelector("#resultatMeteo");
    if (!ville) {
        message.textContent = "Veuillez saisir une ville.";
        return;
    }
    message.textContent = "Chargement...";
    resultat.innerHTML = "";
    try {
        const recherche = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&format=json`);
        if (!recherche.ok) {
            throw new Error("Impossible de rechercher cette ville.");
        }
        const geo = await recherche.json();
        if (!geo.results || geo.results.length === 0) {
            throw new Error("Ville introuvable.");
        }
        const lieu = geo.results[0];
        const reponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lieu.latitude}&longitude=${lieu.longitude}&current=temperature_2m,precipitation,wind_speed_10m`);
        if (!reponse.ok) {
            throw new Error("Impossible de charger la météo.");
        }
        const meteo = await reponse.json();
        const courant = meteo.current;
        let conseil = "Vérifiez l'humidité du sol avant d'arroser.";
        if (courant.precipitation > 0) conseil = "Il pleut actuellement : vérifiez l'humidité du sol avant d'arroser.";
        else if (courant.temperature_2m >= 30) conseil = "Temps chaud : arrosez tôt le matin ou en soirée si nécessaire.";
        const titre = document.createElement("h3");
        titre.className = "font-semibold text-gray-800";
        titre.textContent = lieu.name;

        const temperature = document.createElement("p");
        temperature.textContent = `Température : ${courant.temperature_2m} °C`;

        const pluie = document.createElement("p");
        pluie.textContent = `Précipitations : ${courant.precipitation} mm`;

        const vent = document.createElement("p");
        vent.textContent = `Vent : ${courant.wind_speed_10m} km/h`;

        const conseilElement = document.createElement("p");
        conseilElement.className = "mt-2 text-sm text-gray-600";
        conseilElement.textContent = conseil;

        resultat.appendChild(titre);
        resultat.appendChild(temperature);
        resultat.appendChild(pluie);
        resultat.appendChild(vent);
        resultat.appendChild(conseilElement);
        message.textContent = "";
    } catch (erreur) {
        message.textContent = erreur.message;
    }
}
