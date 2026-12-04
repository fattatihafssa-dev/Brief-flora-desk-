
const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;

const scientificNameRegex = /^[A-Za-z\s.-]{2,60}$/;

const quantityRegex = /^\d+$/;

const priceRegex = /^\d+(\.\d{1,2})?$/;

const imageRegex = /^https?:\/\/.+\.(jpg|jpeg|png|webp)(\?.*)?$/i;


export function validatePlantForm(formData) {

    const errors = {};

    // NAME
    if (!formData.name.trim()) {
        errors.name = "Le nom est obligatoire";
    } else if (!nameRegex.test(formData.name.trim())) {
        errors.name = "Nom invalide.";
    }

    // SCIENTIFIC NAME
    if (
        formData.scientificName &&
        !scientificNameRegex.test(formData.scientificName.trim())
    ) {
        errors.scientificName = "Nom scientifique invalide.";
    }

    // CATEGORY
    if (!formData.category.trim()) {
        errors.category = "La catégorie est obligatoire.";
    }

    // EXPOSURE
    if (!formData.exposition.trim()) {
        errors.exposition = "L'exposition est obligatoire.";
    }

    // QUANTITY
    if (
        !quantityRegex.test(String(formData.quantity).trim())
    ) {
        errors.quantity = "La quantité doit être un entier positif.";
    }

    // PRICE
    if (
        !priceRegex.test(String(formData.price).trim()) ||
        Number(formData.price) <= 0
    ) {
        errors.price = "Le prix doit être positif et valide.";
    }

    // IMAGE
    if (
        formData.image &&
        !imageRegex.test(formData.image.trim())
    ) {
        errors.image = "URL de l'image invalide.";
    }

    return errors;
}
