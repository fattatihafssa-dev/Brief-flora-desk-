


const nameRegex = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ\s'-]{1,49}$/;

const scientificNameRegex = /^[A-Za-z\s.-]{2,80}$/;

const quantityRegex = /^\d+$/;

const priceRegex = /^\d+(\.\d{1,2})?$/;





const validCategories = [
    "indoor",
    "aromatic",
    "fruit",
    "succulent"
];

const validExpositions = [
    "sun",
    "partial",
    "shade"
];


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
    if (!validCategories.includes(formData.category)) {

        errors.category = "Veuillez choisir une catégorie valide.";
    }


    // EXPOSITION
    if (!validExpositions.includes(formData.exposition)) {

        errors.exposition = "Veuillez choisir une exposition valide.";
    }


    // QUANTITY
    if (!quantityRegex.test(String(formData.quantity).trim())) {

        errors.quantity = "La quantité doit être un entier positif ou zéro.";
    }


    // PRICE
    if (
        !priceRegex.test(String(formData.price).trim()) ||
        !Number.isFinite(Number(formData.price))
    ) {

        errors.price = "Le prix doit être positif et valide.";
    }


    // IMAGE URL (OPTIONAL)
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


// ==========================================
// 4. HANDLE FORM SUBMISSION
// ==========================================

export function fillForm(plants, refreshPlants) {

    const plantForm = document.getElementById("plant-form");

    const formErrors = document.getElementById("form-errors");

    const plantId = document.getElementById("plant-id");


    if (!plantForm || !plantId) return;


    plantForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // Get the values entered by the user
        const formData = new FormData(plantForm);


        const data = {

            name: String(formData.get("name") || "").trim(),

            scientificName: String(formData.get("scientificName") || "").trim(),

            category: String(formData.get("category") || "").trim(),

            exposition: String(formData.get("exposition") || "").trim(),

            quantity: String(formData.get("quantity") || "").trim(),

            price: String(formData.get("price") || "").trim(),

            image: String(formData.get("image") || "").trim()
        };


        // Validate the entered information
        const errors = validatePlantForm(data);


        // Display validation errors
        if (Object.keys(errors).length > 0) {

            if (formErrors) {

                formErrors.textContent = Object.values(errors).join(" ");
            }

            return;
        }


        // Clear previous errors
        if (formErrors) {

            formErrors.textContent = "";
        }


        // Convert numeric values
        const plantData = {

            ...data,

            quantity: Number(data.quantity),

            price: Number(data.price)
        };


        // Check whether we are editing or adding a plant
        let updatedPlants;


        if (plantId.value) {

            // UPDATE an existing plant
            updatedPlants = plants.map(plant => {

                if (String(plant.id) === plantId.value) {

                    return {
                        ...plant,
                        ...plantData
                    };
                }

                return plant;
            });

        } else {

            // ADD a new plant
            const newPlant = {

                id: Date.now(),

                ...plantData
            };

            updatedPlants = [...plants, newPlant];
        }


        // Update the original plants array
        plants.splice(0, plants.length, ...updatedPlants);


        // Refresh the inventory and dashboard
        refreshPlants();


        // Reset the form
        plantForm.reset();

        plantId.value = "";
    });
}
