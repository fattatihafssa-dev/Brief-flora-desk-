const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";


    export async function getCityCoordinates(city) {
    const response = await fetch(
        `${GEO_URL}?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`
    );

    if (!response.ok) {
        throw new Error("Erreur lors de la recherche de la ville");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable");
    }

    return data.results[0];
}

 export async function getWeather (latitude , longitude) {
    const response = await fetch(
       `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=auto`
    );

 if (!response.ok) {
        throw new Error("Erreur lors de la récupération de la météo");
    }

    const data = await response.json();

    return data.current;
}