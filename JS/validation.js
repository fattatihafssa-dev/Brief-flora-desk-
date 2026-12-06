

const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;

const scientificNameRegex = /^[A-Za-z\s.-]{2,60}$/;

const quantityRegex = /^\d+$/;

const priceRegex = /^\d+(\.\d{1,2})?$/;

export function validatePlantForm(formData) {

    const errors = {};


   

    // NAME
    if (!formData.name.trim()) {
        errors.name = "Le nom est obligatoire.";
    } else if (!nameRegex.test(formData.name.trim())) {
        errors.name = "Nom invalide.";
    }

    // SCIENTIFIC NAME
    if (
        formData.scientificName.trim() &&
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
        errors.quantity = "La quantité doit être un entier positif ou zéro.";
    }

    // PRICE
    if (
        !priceRegex.test(String(formData.price).trim())
    ) {
        errors.price = "Le prix doit être positif et valide.";
    }

    // IMAGE (OPTIONAL)
    if (formData.image.trim()) {

        try {
            const imageURL = new URL(formData.image.trim());

            if (
                imageURL.protocol !== "https:" &&
                imageURL.protocol !== "http:"
            ) {
                errors.image = "URL de l'image invalide.";
            }

        } catch {
            errors.image = "URL de l'image invalide.";
        }
    }

    return errors;
}


export function fillForm() {

    const plantForm = document.getElementById("plant-form");

    if(plantForm) {

        plantForm.addEventListener("submit", async event => {

            event.preventDefault();
            const formData = new formData(form);

            const data = {

                name: String(formData.get("name") || "").trim(),
                scientificName  : String(formData.get("scientificName") ||"").trim(),
                category : String(formData.get("category") ||"").trim(),
                exposition : String(formData.get("exposition") || "").trim(),
                quantity : Number(formData.get("quantity") || "").trim(),
                price : Number(formData.get("price") || "").trim(),
               image : String(formData.get("image") || "").trim(),


            };

            const newPlants = {
                ...plants,

                
            }



        })
    }

    
}
