export function savePlants(plants) {
    localStorage.setItem("plants", JSON.stringify(plants));
}

export  function getSavedPlants() {

    return JSON.parse(localStorage.getItem("plants")) || [];
}