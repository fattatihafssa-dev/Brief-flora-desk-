
import { getPlants } from "./api.js";

import {
    updatePlantsDisplay,
    resetPagination,
    displayWeather,
    getWeatherDescription,
    getPlantAdvice,
    showWeatherLoading,
    displayWeatherError
} from "./ui.js";

import { fillForm } from "./validation.js";

import { getCityCoordinates, getWeather } from "./weather.js";

import { savePlants, getSavedPlants } from "./STORAGE.js";






let plants = [];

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
const formErrors = document.getElementById("form-errors");
const addPlantBtn = document.getElementById("add-plant-btn");

const totalReferences = document.getElementById("total-references");
const totalQuantity = document.getElementById("total-quantity");
const totalValue = document.getElementById("total-value");

const cityInput = document.getElementById("city-input");
const weatherSearchBtn = document.getElementById("weather-search-btn");


function getCategoryValue(category) {

    const categories = {
        "Plante d'intérieur": "indoor",
        "Aromatique": "aromatic",
        "Arbre fruitier": "fruit",
        "Succulente": "succulent"
    };

    return categories[category] || category;
}


function getExposureValue(exposition) {

    const expositions = {
        "Plein soleil": "sun",
        "Lumière indirecte": "partial",
        "Mi-ombre": "partial",
        "Ombre": "shade"
    };

    return expositions[exposition] || exposition;
}




async function handleWeatherSearch() {

    if (!cityInput) return;

    const city = cityInput.value.trim();

    if (!city) {

        displayWeatherError("Veuillez entrer une ville.");

        return;
    }

    showWeatherLoading();

    const loading = document.getElementById("weather-loading");

    if (loading) {
        loading.textContent = "Chargement de la météo...";
    }

    try {

        // Find the city's coordinates
        const cityData = await getCityCoordinates(city);

        // Get the current weather
        const weather = await getWeather(
            cityData.latitude,
            cityData.longitude
        );

        // Display the weather information
        displayWeather(weather, cityData);

        const description = document.getElementById("weather-description");

        const advice = document.getElementById("weather-advice-text");

        if (description) {
            description.textContent = getWeatherDescription(weather.weather_code);
        }

        if (advice) {
            advice.textContent = getPlantAdvice(weather);
        }

        // Remember the last searched city
        try {
            localStorage.setItem("weatherCity", city);
        } catch (error) {
            console.error("Erreur lors de la sauvegarde de la ville :", error);
        }

    } catch (error) {

        displayWeatherError(
            error.message || "Impossible de récupérer les données météo."
        );
    }
}


// Connect the weather button to the function
if (weatherSearchBtn) {

    weatherSearchBtn.addEventListener("click", handleWeatherSearch);
}



function updateDashboard() {

    // Total number of plant references
    if (totalReferences) {
        totalReferences.textContent = plants.length;
    }

    // Total quantity of plants
    const quantity = plants.reduce((total, plant) => {

        return total + Number(plant.quantity || 0);

    }, 0);

    if (totalQuantity) {
        totalQuantity.textContent = quantity;
    }


    // Total financial value of the inventory
    const value = plants.reduce((total, plant) => {

        return total + (
            Number(plant.quantity || 0) *
            Number(plant.price || 0)
        );

    }, 0);

    if (totalValue) {
        totalValue.textContent = value.toFixed(2) + " DH";
    }
}


function refreshPlants() {

    updatePlantsDisplay(
        plants,
        plantSearch ? plantSearch.value : "",
        categoryFilter ? categoryFilter.value : "all",
        sortSelect ? sortSelect.value : "name-asc"
    );

    updateDashboard();

    // Save the latest inventory
    savePlants(plants);
}


// Connect the form submission
fillForm(plants, refreshPlants);




if (addPlantBtn) {

    addPlantBtn.addEventListener("click", function() {

        if (plantForm) {
            plantForm.reset();
        }

        if (plantId) {
            plantId.value = "";
        }

        if (formErrors) {
            formErrors.textContent = "";
        }

        const formSection = document.getElementById("plant-form-section");

        if (formSection) {

            formSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
}




function handleDeletePlant(id) {

    const confirmed = confirm(
        "Voulez-vous vraiment supprimer cette plante ?"
    );

    if (!confirmed) return;

    const plantIndex = plants.findIndex(plant => {

        return String(plant.id) === String(id);
    });

    if (plantIndex === -1) return;

    // Remove the plant from the original array
    plants.splice(plantIndex, 1);

    // Refresh the inventory and save the changes
    refreshPlants();
}


function handleEditPlant(id) {

    const selectedPlant = plants.find(plant => {

        return String(plant.id) === String(id);
    });

    if (!selectedPlant || !plantForm) return;

    // Fill the form with the selected plant's information
    plantId.value = selectedPlant.id;

    plantName.value = selectedPlant.name || "";

    scientificName.value = selectedPlant.scientificName || "";

    plantCategory.value = getCategoryValue(selectedPlant.category);

    plantExposure.value = getExposureValue(selectedPlant.exposition);

    plantQuantity.value = selectedPlant.quantity;

    plantPrice.value = selectedPlant.price;

    plantImage.value = selectedPlant.image || "";

    if (formErrors) {
        formErrors.textContent = "";
    }

    plantForm.scrollIntoView({
        behavior: "smooth"
    });
}


if (grid) {

    grid.addEventListener("click", function(event) {

        // Find the clicked edit or delete button
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        // Find the card containing the button
        const card = button.closest("[data-id]");

        if (!card) return;

        const id = card.dataset.id;

        if (button.dataset.action === "delete") {

            handleDeletePlant(id);
        }

        if (button.dataset.action === "edit") {

            handleEditPlant(id);
        }
    });
}



if (resetFormBtn) {

    resetFormBtn.addEventListener("click", function() {

        if (plantId) {
            plantId.value = "";
        }

        if (formErrors) {
            formErrors.textContent = "";
        }
    });
}



if (plantSearch) {
    plantSearch.addEventListener("input", function() {
        resetPagination();
        refreshPlants();
    });
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", function() {
        resetPagination();
        refreshPlants();
    });
}

if (sortSelect) {
    sortSelect.addEventListener("change", function() {
        resetPagination();
        refreshPlants();
    });
}

async function loadPlants() {

    const loading = document.getElementById("inventory-loading");

    const errorElement = document.getElementById("inventory-error");

    try {

        if (loading) {

            loading.textContent = "Chargement de l'inventaire...";

            loading.hidden = false;
        }

        if (errorElement) {
            errorElement.hidden = true;
        }


        // Check whether an inventory was already saved
        let hasSavedInventory = false;

        try {

            hasSavedInventory = localStorage.getItem("plants") !== null;

        } catch (error) {

            console.error("Erreur lors de la lecture du stockage :", error);
        }


        let loadedPlants;

        if (hasSavedInventory) {

            // Load the saved inventory
            loadedPlants = getSavedPlants();

        } else {

            // Otherwise, load the initial JSON inventory
            loadedPlants = await getPlants();
        }


        if (!Array.isArray(loadedPlants)) {

            throw new Error("Les données des plantes sont invalides.");
        }


        // Update the original plants array
        plants.splice(0, plants.length, ...loadedPlants);

        // Display the inventory and dashboard
        refreshPlants();

    } catch (error) {

        console.error("Erreur lors du chargement des plantes :", error);

        if (errorElement) {

            errorElement.textContent =
                "Impossible de charger les plantes. Veuillez réessayer.";

            errorElement.hidden = false;
        }

    } finally {

        if (loading) {
            loading.hidden = true;
        }
    }
}



// Restore the last searched city
try {

    const savedCity = localStorage.getItem("weatherCity");

    if (savedCity && cityInput) {
        cityInput.value = savedCity;
    }

} catch (error) {

    console.error("Erreur lors de la récupération de la ville :", error);
}


// Load the inventory and weather
loadPlants();

handleWeatherSearch();
