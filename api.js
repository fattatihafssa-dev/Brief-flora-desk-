const BASE_URL ="./data/plants.json";

export  async function getPlants () {

    try {

    const response = await fetch (BASE_URL);
    if(!response.ok) {
        throw new Error ("something went wrong");
       }

       const data = await response.json()
  
}   catch (error) {
    console.log("something went wrong")

     

}

    


}
