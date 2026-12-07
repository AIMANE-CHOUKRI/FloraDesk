export function validerPlante(plante) {
    const nom = /^[\p{L}][\p{L} '’-]*$/u;
    if (!nom.test(plante.name.trim())) {
        alert("Le nom doit contenir uniquement des lettres.");
        return false;
    }
    if (!nom.test(plante.scientificName.trim())) {
        alert("Veuillez vérifier le nom scientifique.");
        return false;
    }
    if (!Number.isInteger(plante.quantity) || plante.quantity < 0) {
        alert("La quantité doit être un nombre entier positif ou nul.");
        return false;
    }
    if (!Number.isFinite(plante.price) || plante.price <= 0) {
        alert("Le prix doit être supérieur à zéro.");
        return false;
    }
    return true;
}
