
export function showMessages(text, type = "info") {

    const message = document.createElement("p");

    message.textContent = text;

    message.className = "text-center text-muted";

    if (type === "error") {
        message.className = "text-center text-red-600";
    }

    if (type === "success") {
        message.className = "text-center text-green-600";
    }

    if (type === "warning") {
        message.className = "text-center text-yellow-600";
    }

    const container = document.getElementById("messages-container");

    if (container) {
        container.replaceChildren(message);
    }
}


// SEARCH PLANTS

function searchPlants(plants, search) {

    const searchValue = search.toLowerCase().trim();

    return plants.filter(plant => {

        const name = (plant.name || "").toLowerCase();

        const scientificName = (plant.scientificName || "").toLowerCase();

        return name.includes(searchValue) ||
               scientificName.includes(searchValue);
    });
}


// FILTER PLANTS

function filterPlants(plants, category) {

    if (category === "all") {
        return plants;
    }

    const categories = {
        indoor: ["indoor", "Plante d'intérieur"],
        aromatic: ["aromatic", "Aromatique"],
        fruit: ["fruit", "Arbre fruitier"],
        succulent: ["succulent", "Succulente"],
        ornamental: ["ornamental", "Plante ornementale"]
    };

    const acceptedCategories = categories[category] || [category];

    return plants.filter(plant => {
        return acceptedCategories.includes(plant.category);
    });
}


// SORT PLANTS

function sortPlants(plants, sort) {

    const copy = [...plants];

    switch (sort) {

        case "name-asc":
            return copy.sort((a, b) =>
                (a.name || "").localeCompare(b.name || "")
            );

        case "name-desc":
            return copy.sort((a, b) =>
                (b.name || "").localeCompare(a.name || "")
            );

        case "price-asc":
            return copy.sort((a, b) =>
                Number(a.price) - Number(b.price)
            );

        case "price-desc":
            return copy.sort((a, b) =>
                Number(b.price) - Number(a.price)
            );

        case "quantity-asc":
            return copy.sort((a, b) =>
                Number(a.quantity) - Number(b.quantity)
            );

        case "quantity-desc":
            return copy.sort((a, b) =>
                Number(b.quantity) - Number(a.quantity)
            );

        default:
            return copy;
    }
}


// PAGINATION

const PLANTS_PER_PAGE = 6;

let currentPage = 1;


// RESET PAGINATION

export function resetPagination() {

    currentPage = 1;
}


// GET PAGINATED PLANTS

function getPaginatedPlants(plants) {

    const startIndex = (currentPage - 1) * PLANTS_PER_PAGE;

    const endIndex = startIndex + PLANTS_PER_PAGE;

    return plants.slice(startIndex, endIndex);
}


// DISPLAY PAGINATION BUTTONS

function displayPagination(totalPlants, onPageChange) {

    const pagination = document.getElementById("pagination-container");

    if (!pagination) return;

    pagination.replaceChildren();

    const totalPages = Math.ceil(totalPlants / PLANTS_PER_PAGE);

    if (totalPages <= 1) return;

    for (let page = 1; page <= totalPages; page++) {

        const button = document.createElement("button");

        button.type = "button";

        button.textContent = page;

        button.className = "pagination-button";

        if (page === currentPage) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            onPageChange(page);
        });

        pagination.append(button);
    }
}


// UPDATE PLANTS DISPLAY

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


    // Apply search

    let result = searchPlants(plants, search);


    // Apply category filter

    result = filterPlants(result, category);


    // Apply sorting

    result = sortPlants(result, sort);


    // Calculate total pages

    const totalPages = Math.ceil(result.length / PLANTS_PER_PAGE);


    // Keep current page within valid limits

    if (currentPage > totalPages) {

        currentPage = Math.max(1, totalPages);
    }


    // Get plants for current page

    const paginatedPlants = getPaginatedPlants(result);


    // Clear previous cards

    grid.replaceChildren();


    // Empty inventory

    if (plants.length === 0) {

        if (emptyInventory) emptyInventory.hidden = false;

        if (noResults) noResults.hidden = true;

        displayPagination(0, () => {});

        return;
    }


    // No search or filter results

    if (result.length === 0) {

        if (emptyInventory) emptyInventory.hidden = true;

        if (noResults) noResults.hidden = false;

        displayPagination(0, () => {});

        return;
    }


    if (emptyInventory) emptyInventory.hidden = true;

    if (noResults) noResults.hidden = true;


    // Display pagination buttons

    displayPagination(result.length, (page) => {

        currentPage = page;

        updatePlantsDisplay(plants, search, category, sort);

    });


    // DISPLAY PLANT CARDS

    paginatedPlants.forEach(plant => {

        const card = document.createElement("article");

        card.className = "plant-card";

        card.dataset.id = plant.id;


        // Plant image

        const image = document.createElement("img");

        image.alt = plant.name || "Plante";

        if (plant.image) {
            image.src = plant.image;
        }


        // Card content

        const content = document.createElement("div");

        content.className = "plant-card-content";


        // Plant name

        const name = document.createElement("h3");

        name.textContent = plant.name || "";


        // Scientific name

        const scientificName = document.createElement("p");

        scientificName.textContent = plant.scientificName || "";


        // Category

        const categoryText = document.createElement("p");

        categoryText.textContent = `Catégorie : ${plant.category || ""}`;


        // Exposure

        const exposition = document.createElement("p");

        exposition.textContent = `Exposition : ${plant.exposition || ""}`;


        // Quantity

        const quantity = document.createElement("p");

        quantity.textContent = `Quantité : ${plant.quantity}`;


        // Price

        const price = document.createElement("p");

        price.textContent = `Prix : ${plant.price} DH`;


        // Critical stock alert

        if (Number(plant.quantity) <= 5) {

            const stockMessage = document.createElement("p");

            stockMessage.className = "critical-stock";

            stockMessage.textContent = "Stock critique";

            content.append(stockMessage);
        }


        // Edit button

        const editButton = document.createElement("button");

        editButton.type = "button";

        editButton.dataset.action = "edit";

        editButton.textContent = "Modifier";


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.dataset.action = "delete";

        deleteButton.textContent = "Supprimer";


        // Add elements to card

        content.prepend(
            name,
            scientificName,
            categoryText,
            exposition,
            quantity,
            price
        );

        content.append(editButton, deleteButton);

        card.append(image, content);

        grid.append(card);

    });
}


// DISPLAY WEATHER

export function displayWeather(weather, cityData) {

    const weatherCity = document.getElementById("weather-city");

    const weatherTemperature = document.getElementById("weather-temperature");

    const weatherWind = document.getElementById("weather-wind");

    const weatherPrecipitation = document.getElementById("weather-precipitation");

    const loading = document.getElementById("weather-loading");

    const content = document.getElementById("weather-content");


    if (weatherCity) {
        weatherCity.textContent = `${cityData.name}, ${cityData.country}`;
    }

    if (weatherTemperature) {
        weatherTemperature.textContent = `${weather.temperature_2m} °C`;
    }

    if (weatherWind) {
        weatherWind.textContent = `${weather.wind_speed_10m} km/h`;
    }

    if (weatherPrecipitation) {
        weatherPrecipitation.textContent = `${weather.precipitation} mm`;
    }

    if (loading) loading.hidden = true;

    if (content) content.hidden = false;
}


// GET WEATHER DESCRIPTION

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


// GET PLANT ADVICE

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


// SHOW WEATHER LOADING

export function showWeatherLoading() {

    const loading = document.getElementById("weather-loading");

    const error = document.getElementById("weather-error");

    const content = document.getElementById("weather-content");


    if (loading) loading.hidden = false;

    if (error) error.hidden = true;

    if (content) content.hidden = true;
}


// DISPLAY WEATHER ERROR

export function displayWeatherError(message) {

    const loading = document.getElementById("weather-loading");

    const content = document.getElementById("weather-content");

    const error = document.getElementById("weather-error");


    if (loading) loading.hidden = true;

    if (content) content.hidden = true;

    if (error) {

        error.textContent = message;

        error.hidden = false;
    }
}
