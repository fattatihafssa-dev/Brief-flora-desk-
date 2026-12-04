
import { getPlants } from "./api.js";

import {
    updatePlantsDisplay
} from "./ui.js";

// ================= STATE =================

let plants = [];

// ================= DOM ELEMENTS =================

const grid = document.getElementById("plants-container");

const plantSearch = document.getElementById("plant-search");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-plants");

const plantForm = document.getElementById("plant-form");

const plantId = document.getElementById("plant-id");
const plantName = document.getElementById("plant-name");
const scientificName = document.getElementById("scientific-name");
const plantCategory = document.getElementById("plant-category");
const plantExposure = document.getElementById("plant-exposure");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");

const resetFormBtn = document.getElementById("reset-form-btn");

// ================= LOAD PLANTS =================

async function loadPlants() {
    try {
        plants = await getPlants();

        refreshPlants();

    } catch (error) {
        console.error("Unable to load plants:", error);
    }
}

// ================= REFRESH DISPLAY =================

function refreshPlants() {
    updatePlantsDisplay(
        plants,
        plantSearch.value,
        categoryFilter.value,
        sortSelect.value
    );
}

// ================= DELETE PLANT =================

function handleDeletePlant(id) {
    const confirmed = confirm(
        "Voulez-vous vraiment supprimer cette plante ?"
    );

    if (!confirmed) {
        return;
    }

    plants = plants.filter(
        plant => String(plant.id) !== String(id)
    );

    refreshPlants();

    console.log("Plant deleted:", id);
}

// ================= EDIT PLANT =================

function handleEditPlant(id) {
    const selectedPlant = plants.find(
        plant => String(plant.id) === String(id)
    );

    if (!selectedPlant) {
        return;
    }

    plantId.value = selectedPlant.id;
    plantName.value = selectedPlant.name;
    scientificName.value = selectedPlant.scientificName;
    plantCategory.value = selectedPlant.category;
    plantExposure.value = selectedPlant.exposition;
    plantQuantity.value = selectedPlant.quantity;
    plantPrice.value = selectedPlant.price;
    plantImage.value = selectedPlant.image || "";

    plantForm.scrollIntoView({
        behavior: "smooth"
    });
}

// ================= BUTTON CONNECTION =================

// Event delegation: listen to clicks on the grid.
if (grid) {
    grid.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        const card = button.closest("[data-id]");

        if (!card) {
            return;
        }

        const id = card.dataset.id;

        if (button.dataset.action === "delete") {
            handleDeletePlant(id);
        }

        if (button.dataset.action === "edit") {
            handleEditPlant(id);
        }
    });
}

// ================= CREATE / UPDATE =================

if (plantForm) {
    plantForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const updatedPlant = {
            name: plantName.value.trim(),
            scientificName: scientificName.value.trim(),
            category: plantCategory.value,
            exposition: plantExposure.value,
            quantity: Number(plantQuantity.value),
            price: Number(plantPrice.value),
            image: plantImage.value.trim()
        };

        if (plantId.value !== "") {

            // UPDATE EXISTING PLANT

            const index = plants.findIndex(
                plant => String(plant.id) === String(plantId.value)
            );

            if (index !== -1) {
                updatedPlant.id = plants[index].id;

                // Preserve fields not included in the form.
                updatedPlant.watering = plants[index].watering;

                plants[index] = updatedPlant;
            }

        } else {

            // CREATE NEW PLANT

            updatedPlant.id = Date.now();

            updatedPlant.watering = "";

            plants.push(updatedPlant);
        }

        refreshPlants();

        plantForm.reset();
        plantId.value = "";

        console.log("Inventory updated:", plants);
    });
}

// ================= RESET FORM =================

if (resetFormBtn) {
    resetFormBtn.addEventListener("click", function() {
        plantForm.reset();
        plantId.value = "";
    });
}

// ================= SEARCH / FILTER / SORT =================

if (plantSearch) {
    plantSearch.addEventListener("input", refreshPlants);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", refreshPlants);
}

if (sortSelect) {
    sortSelect.addEventListener("change", refreshPlants);
}

// ================= START APPLICATION =================

loadPlants();
