const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;

const scientificNameRegex = /^[A-Za-z\s.-]{2,60}$/;

const quantityRegex = /^\d+$/;

const priceRegex = /^\d+(\.\d{1,2})?$/;

const imageRegex = /^https?:\/\/[^\s]+$/i;

  
  
  
  
  export function validatePlantForm(formData) {

    const errors = {};

    if(!formData) {
        return {
            isValid : false,
            errors : {form :"Données du formulaire manquantes." }

        };
    }

        if(!formData.name.trim()) {
            errors.name = "Le nom est obligatoire";
        } else if (!nameRegex.test(formData.name.trim())) {
            errors.name = "Nom invalid.";
        }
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
    if (!quantityRegex.test(String(formData.quantity))) {
        errors.quantity = "La quantité doit être un nombre entier.";
    }

    // PRICE
    if (!priceRegex.test(String(formData.price))) {
        errors.price = "Le prix doit être un nombre valide.";
    }

    // IMAGE (optional)
    if (
        formData.image.trim() !== "" &&
        !imageRegex.test(formData.image.trim())
    ) {
        errors.image = "URL de l'image invalide.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}
