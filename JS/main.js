
import { getPlants, createPlant } from "./api.js";

import {
    updatePlantsDisplay,
    displayWeather,
    getWeatherDescription,
    getPlantAdvice,
    showWeatherLoading,
    displayWeatherError
} from "./ui.js";

import { validatePlantForm } from "./validation.js";

import {
    getCityCoordinates,
    getWeather
} from "./weather.js";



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

    // Check if input is empty
    if (!city) {
        displayWeatherError("Veuillez entrer une ville.");
        return;
    }

    // Show loading
    showWeatherLoading();

    try {

        // 1. Get city coordinates
        const cityData = await getCityCoordinates(city);

        // 2. Get weather information
        const weather = await getWeather(
            cityData.latitude,
            cityData.longitude
        );

        

        // 3. Display weather
        displayWeather(weather, cityData);

        // 4. Display weather description
        weatherDescription.textContent =
            getWeatherDescription(weather.weather_code);

        // 5. Display plant advice
        weatherAdviceText.textContent =
            getPlantAdvice(weather);

    } catch (error) {

        displayWeatherError(error.message);

    }
}

// CONNECT WEATHER BUTTON

if (weatherSearchBtn) {
    weatherSearchBtn.addEventListener("click", handleWeatherSearch);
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
}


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
    }, 0);

    totalQuantity.textContent = quantity;

    const value = plants.reduce((total, plant) => {
        return total + Number(plant.quantity) * Number(plant.price);
    }, 0);

    totalValue.textContent = value.toFixed(2) + " DH";
}


function refreshPlants() {

    updatePlantsDisplay(
        plants,
        plantSearch.value,
        categoryFilter.value,
        sortSelect.value
    );

    updateDashboard();
}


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



if (resetFormBtn) {

    resetFormBtn.addEventListener("click", function() {

        plantForm.reset();
        plantId.value = "";
        formErrors.textContent = "";

    });
}


if (plantSearch) {
    plantSearch.addEventListener("input", refreshPlants);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", refreshPlants);
}

if (sortSelect) {
    sortSelect.addEventListener("change", refreshPlants);
}



loadPlants();
// LOAD DEFAULT WEATHER
handleWeatherSearch();
