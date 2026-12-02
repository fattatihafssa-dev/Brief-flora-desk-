const BASE_URL ="./data/plants.json";

export  async function getPlants () {

    try {

    const response = await fetch (BASE_URL);
    if(!response.ok) {
        throw new Error ("something went wrong");
       }

       const data = await response.json();

       return data; 
  
}   catch (error) {
    console.error(error);
    throw error;
}
}

     
