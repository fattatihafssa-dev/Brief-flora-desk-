
const nameRegex = /^[A-Za-zÀ-ÿ\s'-]{2,50}$/;
const scientificNameRegex = /^[A-Za-z\s.-]{2,60}$/;
const quantityRegex = /^\d+$/;
const priceRegex = /^\d+(\.\d{1,2})?$/;

export function validatePlantForm(formData) {
    const errors = {};

    if (!formData.name.trim()) {
        errors.name = "Le nom est obligatoire.";
    } else if (!nameRegex.test(formData.name.trim())) {
        errors.name = "Nom invalide.";
    }

    if (
        formData.scientificName.trim() &&
        !scientificNameRegex.test(formData.scientificName.trim())
    ) {
        errors.scientificName = "Nom scientifique invalide.";
    }

    if (!formData.category.trim()) {
        errors.category = "La catégorie est obligatoire.";
    }

    if (!formData.exposition.trim()) {
        errors.exposition = "L'exposition est obligatoire.";
    }

    if (!quantityRegex.test(String(formData.quantity).trim())) {
        errors.quantity = "La quantité doit être un entier positif ou zéro.";
    }

    if (!priceRegex.test(String(formData.price).trim())) {
        errors.price = "Le prix doit être positif et valide.";
    }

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

export function fillForm(plants, refreshPlants) {
    const plantForm = document.getElementById("plant-form");
    const formErrors = document.getElementById("form-errors");
    const plantId = document.getElementById("plant-id");

    if (!plantForm) return;

    plantForm.addEventListener("submit", event => {
        event.preventDefault();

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

        const errors = validatePlantForm(data);

        if (Object.keys(errors).length > 0) {
            formErrors.textContent = Object.values(errors).join(" ");
            return;
        }

        formErrors.textContent = "";

        const plantData = {
            ...data,
            quantity: Number(data.quantity),
            price: Number(data.price)
        };

        let updatedPlants;

        if (plantId.value) {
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
            const newPlant = {
                id: Date.now(),
                ...plantData
            };

            updatedPlants = [...plants, newPlant];
        }

        plants.splice(0, plants.length, ...updatedPlants);

        refreshPlants();

        plantForm.reset();
        plantId.value = "";
    });
}
