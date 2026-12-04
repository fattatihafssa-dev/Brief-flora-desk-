
import { getPlants, createPlant } from "./api.js";

import { updatePlantsDisplay } from "./ui.js";

import { validatePlantForm } from "./validation.js";

import {
    getCityCoordinates,
    getWeather
} from "./weather.js";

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
const formErrors = document.getElementById("form-errors");


const addPlantBtn = document.getElementById("add-plant-btn");

const totalReferences = document.getElementById("total-references");
const totalQuantity = document.getElementById("total-quantity");
const totalValue = document.getElementById("total-value");

// ================= WEATHER ELEMENTS =================

const cityInput = document.getElementById("city-input");
const weatherSearchBtn = document.getElementById("weather-search-btn");

const weatherLoading = document.getElementById("weather-loading");
const weatherError = document.getElementById("weather-error");
const weatherContent = document.getElementById("weather-content");

const weatherCity = document.getElementById("weather-city");
const weatherDescription = document.getElementById("weather-description");
const weatherTemperature = document.getElementById("weather-temperature");
const weatherWind = document.getElementById("weather-wind");
const weatherPrecipitation = document.getElementById("weather-precipitation");
const weatherAdviceText = document.getElementById("weather-advice-text");



async function handleWeatherSearch() {

    const city = cityInput.value.trim();

    // Check if the input is empty
    if (!city) {
        weatherError.textContent = "Veuillez entrer une ville.";
        weatherError.hidden = false;
        return;
    }

    // Show loading message
    weatherLoading.hidden = false;
    weatherError.hidden = true;
    weatherContent.hidden = true;

    try {

        // STEP 1: Get city coordinates
        const cityData = await getCityCoordinates(city);

        // STEP 2: Get weather information
        const weather = await getWeather(
            cityData.latitude,
            cityData.longitude
        );

        // STEP 3: Display city name
        weatherCity.textContent =
            `${cityData.name}, ${cityData.country}`;

        // STEP 4: Display weather information
        weatherTemperature.textContent =
            weather.temperature_2m;

        weatherWind.textContent =
            weather.wind_speed_10m;

        weatherPrecipitation.textContent =
            weather.precipitation;

        // Hide loading and show results
        weatherLoading.hidden = true;
        weatherContent.hidden = false;

    } catch (error) {

        weatherLoading.hidden = true;
        weatherError.textContent = error.message;
        weatherError.hidden = false;
    }
}



if (addPlantBtn) {
    addPlantBtn.addEventListener("click", function() {

        plantForm.reset();
        plantId.value = "";
        formErrors.textContent = "";

        document.getElementById("plant-form-section").scrollIntoView({
            behavior: "smooth"
        });

    });

// ================= LOAD PLANTS =================

async function loadPlants() {
    try {
        plants = await getPlants();
        refreshPlants();
    } catch (error) {
        console.error("Unable to load plants:", error);
    }
}


function updateDashboard() {

    totalReferences.textContent = plants.length;

    const quantity = plants.reduce((total, plant) => {
        return total + Number(plant.quantity || 0);

    },0);

    totalQuantity.textContent = quantity;

    const value = plants.reduce((total , plant) => {
        return total + Number(plant.quantity)* Number(plant.price);

    },0);

      totalValue.textContent  = value.toFixed(2) + "DH";
}



// ================= REFRESH DISPLAY =================

function refreshPlants() {
    updatePlantsDisplay(
        plants,
        plantSearch.value,
        categoryFilter.value,
        sortSelect.value
    );


updateDashboard()
}
// ================= DELETE PLANT =================

function handleDeletePlant(id) {
    const confirmed = confirm(
        "Voulez-vous vraiment supprimer cette plante ?"
    );

    if (!confirmed) return;

    plants = plants.filter(
        plant => String(plant.id) !== String(id)
    );

    refreshPlants();
}


// ================= EDIT PLANT =================

function handleEditPlant(id) {
    const selectedPlant = plants.find(
        plant => String(plant.id) === String(id)
    );

    if (!selectedPlant) return;

    plantId.value = selectedPlant.id;
    plantName.value = selectedPlant.name;
    scientificName.value = selectedPlant.scientificName || "";
    plantCategory.value = selectedPlant.category;
    plantExposure.value = selectedPlant.exposition;
    plantQuantity.value = selectedPlant.quantity;
    plantPrice.value = selectedPlant.price;
    plantImage.value = selectedPlant.image || "";

    formErrors.textContent = "";

    plantForm.scrollIntoView({
        behavior: "smooth"
    });
}

// ================= BUTTON CONNECTION =================

if (grid) {
    grid.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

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

// ================= CREATE / UPDATE =================
// ================= CREATE / UPDATE =================

async function handleSubmitPlant(formData) {

    const errors = validatePlantForm(formData);

    if (Object.keys(errors).length > 0) {
        formErrors.textContent = Object.values(errors).join(" ");
        return;
    }

    formErrors.textContent = "";

    const plantData = {
        name: formData.name.trim(),
        scientificName: formData.scientificName.trim(),
        category: formData.category,
        exposition: formData.exposition,
        quantity: Number(formData.quantity),
        price: Number(formData.price),
        image: formData.image.trim()
    };

    try {

        // UPDATE
        if (plantId.value !== "") {

            // We will connect this to the PUT API next.

            const index = plants.findIndex(
                plant => String(plant.id) === String(plantId.value)
            );

            if (index === -1) return;

            plantData.id = plants[index].id;
            plantData.watering = plants[index].watering;

            plants[index] = plantData;

        } else {

            // CREATE
            const newPlant = await createPlant(plantData);

            plants.push(newPlant);
        }

        refreshPlants();

        plantForm.reset();
        plantId.value = "";

    } catch (error) {
        console.error("Error saving plant:", error);
        formErrors.textContent = "Erreur lors de l'enregistrement.";
    }
}
// =================
//  FORM SUBMIT =================

if (plantForm) {
    plantForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const formData = {
            name: plantName.value,
            scientificName: scientificName.value,
            category: plantCategory.value,
            exposition: plantExposure.value,
            quantity: plantQuantity.value,
            price: plantPrice.value,
            image: plantImage.value
        };

        await handleSubmitPlant(formData);
    });
}
// ================= RESET FORM =================

if (resetFormBtn) {
    resetFormBtn.addEventListener("click", function() {
        plantForm.reset();
        plantId.value = "";
        formErrors.textContent = "";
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
  }
