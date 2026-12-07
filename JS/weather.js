
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// Get the coordinates of a city
export async function getCityCoordinates(city) {
    if (!city.trim()) {
        throw new Error("Veuillez entrer une ville.");
    }

    const response = await fetch(
        `${GEO_URL}?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`
    );

    if (!response.ok) {
        throw new Error("Erreur lors de la recherche de la ville.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable.");
    }

    return data.results[0];
}

// Get the current weather using the city's coordinates
export async function getWeather(latitude, longitude) {
    const response = await fetch(
        `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto`
    );

    if (!response.ok) {
        throw new Error("Erreur lors de la récupération de la météo.");
    }

    const data = await response.json();

    if (!data.current) {
        throw new Error("Les données météo sont indisponibles.");
    }

    return data.current;
}
