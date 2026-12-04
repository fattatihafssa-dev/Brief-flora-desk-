
const grid = document.getElementById("plants-container");
const emptyInventory = document.getElementById("empty-inventory");
const noResults = document.getElementById("no-results");

const plantForm = document.getElementById("plant-form");

const plantId = document.getElementById("plant-id");
const plantName = document.getElementById("plant-name");
const scientificName = document.getElementById("scientific-name");
const plantCategory = document.getElementById("plant-category");
const plantExposure = document.getElementById("plant-exposure");
const plantQuantity = document.getElementById("plant-quantity");
const plantPrice = document.getElementById("plant-price");
const plantImage = document.getElementById("plant-image");

// DISPLAY PLANTS
export function displayPlants(plants, isSearching = false) {
    if (!grid) return;

    grid.replaceChildren();

    if (plants.length === 0) {
        if (emptyInventory) {
            emptyInventory.hidden = isSearching;
        }

        if (noResults) {
            noResults.hidden = !isSearching;
        }

        return;
    }

    if (emptyInventory) emptyInventory.hidden = true;
    if (noResults) noResults.hidden = true;

    plants.forEach(plante => {
        const card = document.createElement("article");
        card.className = "plante-card";
        card.dataset.id = plante.id;

        const image = document.createElement("img");
        image.src = plante.image || "";
        image.alt = plante.name;

        const name = document.createElement("h3");
        name.textContent = plante.name;

        const scientificName = document.createElement("p");
        scientificName.textContent = plante.scientificName;

        const category = document.createElement("p");
        category.textContent = `Catégorie : ${plante.category}`;

        const exposure = document.createElement("p");
        exposure.textContent = `Exposition : ${plante.exposition}`;

        const quantity = document.createElement("p");
        quantity.textContent = `Quantité : ${plante.quantity}`;

        const price = document.createElement("p");
        price.textContent = `Prix : ${plante.price} DH`;

        // DELETE BUTTON
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.type = "button";
        deleteButton.dataset.action = "delete";

        // EDIT BUTTON
        const editButton = document.createElement("button");
        editButton.textContent = "Modifier";
        editButton.type = "button";
        editButton.dataset.action = "edit";

        // CRITICAL STOCK
        if (Number(plante.quantity) <= 5) {
            const warning = document.createElement("p");
            warning.textContent = "Stock critique";
            warning.className = "text-red-600";

            card.append(warning);
        }

        card.append(
            image,
            name,
            scientificName,
            category,
            exposure,
            quantity,
            price,
            deleteButton,
            editButton
        );

        grid.append(card);
    });
}

// SEARCH
function searchPlants(plants, searchTerm) {
    const searchValue = searchTerm.trim().toLowerCase();

    return plants.filter(plante =>
        plante.name.toLowerCase().includes(searchValue) ||
        (plante.scientificName || "").toLowerCase().includes(searchValue)
    );
}

// FILTER
function filterByCategory(plants, selectedCategory) {
    if (selectedCategory === "all") {
        return plants;
    }

    return plants.filter(
        plante => plante.category === selectedCategory
    );
}

// SORT
function sortPlantsList(plants, sortValue) {
    const sortedPlants = [...plants];

    if (sortValue === "name-asc") {
        sortedPlants.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (sortValue === "name-desc") {
        sortedPlants.sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }

    if (sortValue === "quantity-asc") {
        sortedPlants.sort((a, b) =>
            Number(a.quantity) - Number(b.quantity)
        );
    }

    if (sortValue === "quantity-desc") {
        sortedPlants.sort((a, b) =>
            Number(b.quantity) - Number(a.quantity)
        );
    }

    if (sortValue === "price-asc") {
        sortedPlants.sort((a, b) =>
            Number(a.price) - Number(b.price)
        );
    }

    if (sortValue === "price-desc") {
        sortedPlants.sort((a, b) =>
            Number(b.price) - Number(a.price)
        );
    }

    return sortedPlants;
}

// APPLY SEARCH, FILTER AND SORT
export function updatePlantsDisplay(
    plants,
    searchTerm,
    selectedCategory,
    sortValue
) {
    let filteredPlants = searchPlants(plants, searchTerm);

    filteredPlants = filterByCategory(
        filteredPlants,
        selectedCategory
    );

    filteredPlants = sortPlantsList(
        filteredPlants,
        sortValue
    );

    const isSearching =
        searchTerm.trim() !== "" ||
        selectedCategory !== "all";

    displayPlants(filteredPlants, isSearching);
}

 