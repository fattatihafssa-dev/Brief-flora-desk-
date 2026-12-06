
const BASE_URL = "./data/plant.json";



export async function getPlants() {
    const response = await fetch(BASE_URL);

    if (!response.ok) {
        throw new Error("Unable to fetch plants");
    }

    const data = await response.json();

    // Check if the response is an array
    if (Array.isArray(data)) {
        return data;
    }

    // Check if the response contains a plants array
    if (Array.isArray(data.plants)) {
        return data.plants;
    }

    throw new Error("The API did not return a valid plants array.");
}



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
