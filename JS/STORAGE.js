const STORAGE_KEY = "plants";

export function savePlants(plants) {

    try {
        localStorage.setItem(STORAGE_KEY , JSON.stringify(plants));
    } catch (error) {
        console.log("Erreur lors de la sauvegarde:", error);
    }
}


export function getSavedPlants() {

    try {
        const savePlants = localStorage.getItem(STORAGE_KEY);
        if(!savePlants) {

            return [];
        }
        const plants = JSON.parse(savePlants);

        if(!Array.isArray(plants)) {
            return [];
        }

        return plants; 
    } catch (error) {
        console.log("Erreur lors de la récupération :", error);
        return [];
    }
    
}