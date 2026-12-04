
const BASE_URL = "http://localhost:3000/plants";

// GET PLANTS
export async function getPlants() {
    try {
        const response = await fetch(BASE_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch plants");
        }

        return await response.json();

    } catch (error) {
        console.error("Error loading plants:", error);
        throw error;
    }
}

// CREATE PLANT
export async function createPlant(plantData) {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(plantData)
    });

    if (!response.ok) {
        throw new Error("Failed to add plant");
    }

    return await response.json();
}
