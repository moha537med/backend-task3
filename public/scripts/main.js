const searchWeatherBtn = document.getElementById("get-forecast");
const searchInput = document.getElementById("address");

const errorP = document.getElementById("error");

const locationP = document.getElementById("location");

const forecastP = document.getElementById("forecast");


searchWeatherBtn.addEventListener("click" , (e)=> {
    e.preventDefault();
    const address = searchInput.value.trim();
    if(!address){
        handleData("Error : Please Enter a Location", "", "");
        return;
    }
    handleData("", "Location : Loading Location...", "Forecast : Loading Forecast...");
    console.log(address);
    weatherFunc(address);

    searchInput.value = "";
})

let weatherFunc = async (address)=> {
    try {
        const response = await fetch(`http://localhost:3000/weather?address=${address}`);
        const data = await response.json();
        console.log(data);
        if(data.error){
            handleData(`Error : ${data.error}`, "", "");
        }else {
            handleData("", `Location : ${data.location}`, `Forecast : ${data.forecast.temperature}°C , ${data.forecast.status}`);
        }

    } catch (error) {
        console.log(error);
    }
}


function handleData(error , loc , forecast){
    errorP.textContent = error;
    locationP.textContent = loc;
    forecastP.textContent = forecast;
}