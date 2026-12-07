
import { getPlants } from "./api.js";

import {
    updatePlantsDisplay,
    displayWeather,
    getWeatherDescription,
    getPlantAdvice,
    showWeatherLoading,
    displayWeatherError
} from "./ui.js";

import { fillForm } from "./validation.js";

import {
    getCityCoordinates,
    getWeather
} from "./weather.js";

import  {savePlants} from "./STORAGE.js"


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


async function handleWeatherSearch() {

    const city = cityInput.value.trim();

    if (!city) {
        displayWeatherError("Veuillez entrer une ville.");
        return;
    }

    showWeatherLoading();

    try {

        const cityData = await getCityCoordinates(city);

        const weather = await getWeather(
            cityData.latitude,
            cityData.longitude
        );

        displayWeather(weather, cityData);

        document.getElementById("weather-description").textContent =
            getWeatherDescription(weather.weather_code);

        document.getElementById("weather-advice-text").textContent =
            getPlantAdvice(weather);

    } catch (error) {

        displayWeatherError(error.message);

    }
}


if (weatherSearchBtn) {
    weatherSearchBtn.addEventListener("click", handleWeatherSearch);
}


function updateDashboard() {

    totalReferences.textContent = plants.length;

    const quantity = plants.reduce((total, plant) => {
        return total + Number(plant.quantity || 0);
    }, 0);

    totalQuantity.textContent = quantity;

    const value = plants.reduce((total, plant) => {
        return total + Number(plant.quantity || 0) * Number(plant.price || 0);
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


fillForm(plants, refreshPlants);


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


function handleDeletePlant(id, card) {

    const confirmed = confirm(
        "Voulez-vous vraiment supprimer cette plante ?"
    );

    if (!confirmed) return;

    const message = document.createElement("p");

    message.textContent = "Plante supprimée avec succès.";
    message.className = "delete-message";

    card.replaceWith(message);

    plants = plants.filter(plant => {
        return String(plant.id) !== String(id);
    });

    updateDashboard();
}


function handleEditPlant(id) {

    const selectedPlant = plants.find(plant => {
        return String(plant.id) === String(id);
    });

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
            handleDeletePlant(id, card);
        }

        if (button.dataset.action === "edit") {
            handleEditPlant(id);
        }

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


async function loadPlants() {
    try {
        const loadedPlants = await getPlants();

        plants.splice(0, plants.length, ...loadedPlants);

        refreshPlants();

    } catch (error) {
        console.error(error);
    }
}

loadPlants();

handleWeatherSearch();
