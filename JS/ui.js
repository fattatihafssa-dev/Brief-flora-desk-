export function showMessages(text, type = "info") {

    // Create the paragraph
    const message = document.createElement("p");

    // Add the text
    message.textContent = text;

    // Add the default class
    message.className = "text-center text-muted";

    // Choose the message style
    if (type === "error") {
        message.className = "text-center text-red-600";
    }

    if (type === "success") {
        message.className = "text-center text-green-600";
    }

    if (type === "warning") {
        message.className = "text-center text-yellow-600";
    }

    // Select the container
    const container = document.getElementById("messages-container");

    // Insert the message
    container.replaceChildren(message);
}


function searchPlants(plants, search) {
    return plants.filter(plant => {
        return plant.name.toLowerCase().includes(search.toLowerCase());
    });
}

function filterPlants(plants, category) {
    if (category === "all") {
        return plants;
    }

    return plants.filter(plant => {
        return plant.category === category;
    });
}

function sortPlants(plants, sort) {
    const copy = [...plants];

    switch (sort) {
        case "name-asc":
            return copy.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        case "name-desc":
            return copy.sort((a, b) =>
                b.name.localeCompare(a.name)
            );

        case "price-asc":
            return copy.sort((a, b) => a.price - b.price);

        case "price-desc":
            return copy.sort((a, b) => b.price - a.price);

        case "quantity-asc":
            return copy.sort((a, b) => a.quantity - b.quantity);

        case "quantity-desc":
            return copy.sort((a, b) => b.quantity - a.quantity);

        default:
            return copy;
    }
}



export function updatePlantsDisplay(
    plants,
    search = "",
    category = "all",
    sort = "name-asc"
) {
    const grid = document.getElementById("plants-container");

    const emptyInventory = document.getElementById("empty-inventory");
    const noResults = document.getElementById("no-results");

    if (!Array.isArray(plants)) {
        console.error("Plants must be an array:", plants);
        return;
    }

    if (!grid) return;

    let result = searchPlants(plants, search);

    result = filterPlants(result, category);

    result = sortPlants(result, sort);

    grid.replaceChildren();

    if (plants.length === 0) {
        if (emptyInventory) emptyInventory.hidden = false;
        if (noResults) noResults.hidden = true;
        return;
    }

    if (result.length === 0) {
        if (emptyInventory) emptyInventory.hidden = true;
        if (noResults) noResults.hidden = false;
        return;
    }

    if (emptyInventory) emptyInventory.hidden = true;
    if (noResults) noResults.hidden = true;

    result.forEach(plant => {
        const card = document.createElement("article");

        card.className = "plant-card";
        card.dataset.id = plant.id;

        card.innerHTML = `
            <img src="${plant.image || ""}" alt="${plant.name}">

            <div class="plant-card-content">
                <h3>${plant.name}</h3>

                <p>${plant.scientificName || ""}</p>
                <p>Catégorie : ${plant.category}</p>
                <p>Exposition : ${plant.exposition}</p>
                <p>Quantité : ${plant.quantity}</p>
                <p>Prix : ${plant.price} DH</p>

                ${plant.quantity <= 5
                    ? '<p class="critical-stock">Stock critique</p>'
                    : ""
                }

                <button type="button" data-action="edit">
                    Modifier
                </button>

                <button type="button" data-action="delete">
                    Supprimer
                </button>
            </div>
        `;

        grid.append(card);
    });
}


export function displayWeather(weather, cityData) {

    const weatherCity = document.getElementById("weather-city");
    const weatherTemperature = document.getElementById("weather-temperature");
    const weatherWind = document.getElementById("weather-wind");
    const weatherPrecipitation = document.getElementById("weather-precipitation");

    weatherCity.textContent = `${cityData.name}, ${cityData.country}`;

    weatherTemperature.textContent = `${weather.temperature_2m} °C`;

    weatherWind.textContent = `${weather.wind_speed_10m} km/h`;

   

    document.getElementById("weather-loading").hidden = true;

    document.getElementById("weather-content").hidden = false;
}


export function getWeatherDescription(code) {

    const descriptions = {
        0: "Ciel dégagé",
        1: "Principalement dégagé",
        2: "Partiellement nuageux",
        3: "Couvert",
        45: "Brouillard",
        48: "Brouillard givrant",
        51: "Bruine légère",
        53: "Bruine modérée",
        55: "Bruine dense",
        61: "Pluie légère",
        63: "Pluie modérée",
        65: "Pluie forte",
        71: "Neige légère",
        73: "Neige modérée",
        75: "Neige forte",
        80: "Averses légères",
        81: "Averses modérées",
        82: "Averses violentes",
        95: "Orage",
        96: "Orage avec grêle",
        99: "Orage avec forte grêle"
    };

    return descriptions[code] || "Conditions inconnues";
}


export function getPlantAdvice(weather) {

    const temperature = weather.temperature_2m;
    const precipitation = weather.precipitation;
    const wind = weather.wind_speed_10m;

    if (precipitation > 0) {
        return "Pluie détectée : évitez d'arroser inutilement vos plantes.";
    }

    if (temperature >= 30) {
        return "Température élevée : vérifiez régulièrement l'humidité du sol.";
    }

    if (wind >= 30) {
        return "Vent fort : protégez les plantes sensibles.";
    }

    return "Conditions normales : maintenez votre routine habituelle d'arrosage.";
}


export function showWeatherLoading() {

    document.getElementById("weather-loading").hidden = false;

    document.getElementById("weather-error").hidden = true;

    document.getElementById("weather-content").hidden = true;
}



export function displayWeatherError(message) {

    document.getElementById("weather-loading").hidden = true;

    document.getElementById("weather-content").hidden = true;

    const error = document.getElementById("weather-error");

    error.textContent = message;

    error.hidden = false;
}
