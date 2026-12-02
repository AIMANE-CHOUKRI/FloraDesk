export async function getPlants(){
    const res =  await fetch("./json/plants.json");
    const data = await res.json();
    return data.plants;
}
