
import { getPlants } from "./api.js";
import {
    displayPlants,
    updatePlantsDisplay
} from "./ui.js";

let plants = [];

async function loadPlants() {
    try {
        plants = await getPlants();

        console.log("Plants:", plants);
        console.log("Number of plants:", plants.length);

        displayPlants(plants);

        console.log("Display function executed");

    } catch (error) {
        console.error("Unable to load plants", error);
    }
}

loadPlants();

const cityInput = document.getElementById("city-input");
const weatherSearchBtn = document.getElementById("weather-search-btn");

const plantSearch = document.getElementById("plant-search");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("sort-plants");

const addPlantBtn = document.getElementById("add-plant-btn");
const savePlantBtn = document.getElementById("save-plant-btn");
const resetFormBtn = document.getElementById("reset-form-btn");

if (weatherSearchBtn && cityInput) {
    weatherSearchBtn.addEventListener("click", function() {
        const city = cityInput.value.trim();

        if (city === "") {
            return;
        }

        console.log(city);
    });
}

function refreshPlants() {
    updatePlantsDisplay(
        plants,
        plantSearch.value,
        categoryFilter.value,
        sortSelect.value
    );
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
