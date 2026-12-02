//plants array, loadPlants(), event listeners, CRUD operations and calls to UI functions.
import {getPlants} from "./api.js";

import {
    displayPlants,
    updatePlantsDisplay

} from "./ui.js";



let plants = [];

const cityInput = document.getElementById("city-input");
const weatherSearchBtn = document.getElementById("weather-search-btn");
 

const addPlantBtn = document.getElementById("add-plant-btn");

const savePlantBtn = document.getElementById("save-plant-btn");
const resetFormBtn = document.getElementById("reset-form-btn");


if(cityInput) {
    cityInput.addEventListener("click",function(event){
        const btn = event.target.closest("btn");

        if(!btn ||cityInput.contains(btn)) {
            return;
        }

     

    })

}

  


