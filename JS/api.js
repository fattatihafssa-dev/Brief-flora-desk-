

const BASE_URL = "./data/plant.json";

export async function getPlants() {
    try {
        const response = await fetch(BASE_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch plants");
        }

        const data = await response.json();

        return data.plants;

    } catch (error) {
        console.error("Error loading plants", error);
        throw error;
    }
}
