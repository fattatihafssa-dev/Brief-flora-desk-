
const BASE_URL = "./data/plant.json";

// Get all plants from the JSON file
export async function getPlants() {
    try {
        const response = await fetch(BASE_URL);

        if (!response.ok) {
            throw new Error("Impossible de charger les plantes.");
        }

        const data = await response.json();

        // Check that the JSON contains a plants array
        if (Array.isArray(data)) {
            return data;
        }

        if (Array.isArray(data.plants)) {
            return data.plants;
        }

        throw new Error("Les données des plantes sont invalides.");

    } catch (error) {
        console.error("Erreur lors du chargement :", error);
        throw error;
    }
}
