
const grid = document.getElementById("plants-container");
const emptyInventory = document.getElementById("empty-inventory");
const noResults = document.getElementById("no-results");

const inventoryMessage = document.getElementById("inventory-message");
const inventoryLoading = document.getElementById("inventory-loading");
const inventoryError = document.getElementById("inventory-error");

const totalReferences = document.getElementById("total-references");
const totalQuantity = document.getElementById("total-quantity");
const totalValue = document.getElementById("total-value");

const weatherLoading = document.getElementById("weather-loading");
const weatherError = document.getElementById("weather-error");
const weatherContent = document.getElementById("weather-content");

const weatherCity = document.getElementById("weather-city");
const weatherDescription = document.getElementById("weather-description");
const weatherTemperature = document.getElementById("weather-temperature");
const weatherWind = document.getElementById("weather-wind");
const weatherPrecipitation = document.getElementById("weather-precipitation");
const weatherAdviceText = document.getElementById("weather-advice-text");

const plantForm = document.getElementById("plant-form");
const plantId = document.getElementById("plant-id");
const plantName = document.getElementById("plant-name");
const scientificName = document.getElementById("scientific-name");
const plantCategory = document.getElementById("plant-category");
const plantExposure = document.getElementById("plant-exposure");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");

const formMessage = document.getElementById("form-message");

const errorMsg = {
    criticalStock: "Stock critique"
};


export function displayPlants(plants, append = false, isSearching = false) {

    if (!grid) return;

    if (!append) {
        grid.replaceChildren();
    }

    // No plants to show
    if (plants.length === 0) {
        if (isSearching) {
            noResults.hidden = false;
            emptyInventory.hidden = true;
        } else {
            emptyInventory.hidden = false;
            noResults.hidden = true;
        }
        return;
    }

    // There are plants: hide both messages
    emptyInventory.hidden = true;
    noResults.hidden = true;

    plants.forEach(plante => {

        const card = document.createElement("article");
        card.dataset.id = plante.id;
        card.className = "plante-card";

        // Image + id badge
        const imageContainer = document.createElement("div");

        const number = document.createElement("span");
        number.textContent = `#${plante.id}`;

        const image = document.createElement("img");
        image.src = plante.image || "";
        image.alt = plante.name;
        image.loading = "lazy";

        image.onerror = () => {
            image.alt = "Image indisponible";
        };

        imageContainer.append(image, number);

        // Texts
        const nameTitle = document.createElement("h3");
        nameTitle.textContent = plante.name;

        const scientificText = document.createElement("p");
        scientificText.textContent = plante.scientificName;
        scientificText.className = "italic";

        const category = document.createElement("p");
        category.textContent = `Catégorie : ${plante.category}`;

        const exposition = document.createElement("p");
        exposition.textContent = `Exposition : ${plante.exposition}`;

        const watering = document.createElement("p");
        watering.textContent = `Arrosage : ${plante.watering}`;

        const quantity = document.createElement("p");
        quantity.textContent = `Quantité : ${plante.quantity}`;

        const price = document.createElement("p");
        price.textContent = `Prix : ${plante.price} DH`;

        // Create Delete button
        const deletButton = document.createElement("button");
        deletButton="Delete button";

        btn.addEventListener("click", function(event) {
            console.log("Delete button clicked");
        });

        // Create Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit button";

        editButton.addEventListener("click", function(event) {
            console.log("Edit button clicked");

         if(!editButton) {
            const btn = deletButton.closest("[data-id]");
            if(!btn) return  ; 
            
         }
          

           
            
        });



        // Append elements to card
        card.append(
            imageContainer,
            nameTitle,
            scientificText,
            category,
            exposition,
            watering,
            quantity,
            price,
            btn,
            editButton
        );

        // Critical stock warning
        if (plante.quantity <= 5) {
            const warning = document.createElement("p");
            warning.textContent = errorMsg.criticalStock;
            warning.className = "text-red-600";
            card.append(warning);
        }

        grid.append(card);

    });
}


// ================= SEARCH / FILTER / SORT =================

function searchPlants(plants, searchTerm) {

    const searchValue = searchTerm.trim().toLowerCase();

    return plants.filter(plante => {
        return (
            plante.name.toLowerCase().includes(searchValue) ||
            plante.scientificName.toLowerCase().includes(searchValue)
        );
    });
}

function filterByCategory(plants, selectedCategory) {

    if (selectedCategory === "all") {
        return plants;
    }

    return plants.filter(plante => {
        return plante.category === selectedCategory;
    });
}


function sortPlantsList(plants, sortValue) {

    const sortedPlants = [...plants];

    if (sortValue === "name-asc") {
        sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortValue === "name-desc") {
        sortedPlants.sort((a, b) => b.name.localeCompare(a.name));
    }

    if (sortValue === "quantity-asc") {
        sortedPlants.sort((a, b) => a.quantity - b.quantity);
    }

    if (sortValue === "quantity-desc") {
        sortedPlants.sort((a, b) => b.quantity - a.quantity);
    }

    if (sortValue === "price-asc") {
        sortedPlants.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "price-desc") {
        sortedPlants.sort((a, b) => b.price - a.price);
    }

    return sortedPlants;
}


function applyPlantFilters(plants, searchTerm, selectedCategory, sortValue) {

    let filteredPlants = searchPlants(plants, searchTerm);
    filteredPlants = filterByCategory(filteredPlants, selectedCategory);
    filteredPlants = sortPlantsList(filteredPlants, sortValue);

    return filteredPlants;
}


export function updatePlantsDisplay(plants, searchTerm, selectedCategory, sortValue) {

    const filteredPlants = applyPlantFilters(
        plants,
        searchTerm,
        selectedCategory,
        sortValue
    );

    const isSearching = searchTerm.trim() !== "" || selectedCategory !== "all";

    displayPlants(filteredPlants, false, isSearching);
}
