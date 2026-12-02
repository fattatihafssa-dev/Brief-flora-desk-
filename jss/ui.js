import { reduceRight } from "lodash";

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

const plantSearch = document.getElementById("plant-search");
const categoryFilter = document.getElementById("category-filter");
const sortPlants = document.getElementById("sort-plants");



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



export function displayPlants( plants , append = false , isSearching = false) {

    if(!grid) return ; 

    if(!append) {
        grid.replaceChildren();

    }

   if(plants.length === 0 ) {

     if(isSearching) {
        noResults.classList.remove("hidden");
        emptyInventory.classList.add("hidden");
     } else {
        emptyInventory.classList.remove("hidden");
        noResults.classList.add("hidden");

     }

        return;
    }


     
    emptyInventory.classList.add("hidden");
    noResults.classList.add("hidden");


    plants.forEach(plante => {
        const card = document.createElement("article");

        card.dataset.id = plante.id;
        card.className=  "plante-card flex min-w-0 cursor-pointer flex-col gap-4 rounded-card bg-white p-4 pb-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg";

        const  imageContainer = document.createElement("div");

        imageContainer.className = "relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-brand-light";
        

              const number = document.createElement("span");
              number.textContent = `#${plante.id}`;
              number.className =  "text-sm font-bold text-muted";

                const image = document.creatElement("img");

                image.src = plante.image || "";
                image.alt = plante.name;
                image.className = "h-24 w-24 object-contain";
                image.loading = "lazy";

                image.onerror = () => {
                    image.alt ="Image indisponible";
                };

                  imageContainer.append(image , number);
                
               const plantName = document.creatElement("h3");

               plantName.textContent = plante.name;

               plantName.className = "text-lg font-bold text-ink";


               const scientificName = document.craetElement("p");
               scientificName.textContent = plante.scientificName;
               scientificName.className = "text-sm text-muted italic";


               const catégorie = document.creatElement("p");
                catégorie.textContent = `Catégorie ${plante.categorie}`
                catégorie.className = "text-lg font-bold texy-ink";


                const exposition = document.creatElement("p");
                exposition.textContent  = `exposition${plante.exposition}`
               exposition.className = "text-sm font-bold";

               const watering  = document.creatElement("p");
                watering.textContent = `Arrosage${plante.watering}`
                watering.className = "text-sm font-bold";
                

                const quantity = document.createElement("p");
                quantity.textContent = `Quantité:${plante.quatity}`
                quantity.className = "text-sm font-bold";

                const price = document.createElement("p");
                price.textContent = `Prix:${plante.price}DH`
                price.className = "text-sm font-bold";

                if(plante.quantity <= 5) {
                    const warning = document.createElement("p");
                    warning.textContent = errorMsg.criticalStock;
                    warning.className = "text-sm font-bold text-red-600";
                    card.append(warning);

                }

                card.append(
                  imageContainer,
                  plantName,
                  scientificName,
                  catégorie,
                  exposition,
                  watering,
                  quantity,
                  price
               );

               grid.append(card);
            });
        }

          
        export function searchPlants(plants, searchTerm) {

           const searchValue = searchTerm.trim().toLowerCase();

           const filteredPlants = plants.filter(plante => {

           const name = plante.name.toLowerCase();

           return name.includes(searchValue);

    });

     return filteredPlants;
}

             export function filterByCategory(plants, selectedCategory) {

                if (selectedCategory === "Tous") {
      
                    return plants;
                }

               const filteredPlants = plants.filter(plante => {
      
                return plante.category === selectedCategory;
   
            });

             return filteredPlants;
            
            }

               
                 export function sortPlantsList (plants , sortValue) {
                    const sortedPlants = [...plants];

                    if(sortValue === "name" ) {
                        sortedPlants.sort((a,b) => a.name.localCompare(b.name));
                    }

                    if(sortValue === "name"

                    if(sortValue === "quantity") {
                        sortedPlants.sort((a,b) => a.quantity - b.quantity);
                    }
                     if (sortValue === "price") {
                     sortedPlants.sort((a, b) => a.price - b.price);
                    }
 
                    return sortedPlants;
                }

                
              export function applyPlantFilters(plants, searchTerm, selectedCategory, sortValue) {

               let filteredPlants = searchPlants(plants, searchTerm);

                  filteredPlants = filterByCategory(filteredPlants, selectedCategory);

                 filteredPlants = sortPlantsList(filteredPlants, sortValue);

                 return filteredPlants;
               }


               export function updatePlantsDisplay(plants) {

               const searchTerm = plantSearch.value;
               const selecyedCategory = categoryFilter.value;
               const sortValue = sortPlants.value;

               const filteredPlants = applyPlantsFilters(
                plants,
                searchTerm,
                selectedCategory,
                sortValue
               );

                    const isSearching = searchTerm.trim() !== "" ||
                        selectedCategory !== "Tous";

                displayPlants(filteredPlants, false, isSearching);
}




                




                    
            
            


              




                    

                



            





            

              


                
            });
        }

         

    

 