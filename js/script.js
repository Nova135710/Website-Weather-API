const API_KEY = "Enter Your Own API Key Here LOL";

const input = document.getElementById("inputCity");
const btnGetWeather = document.getElementById("btnGetWeather");

const description = document.getElementById("description");
const  temp = document.getElementById("temp");
const  feelsLike = document.getElementById("feelsLike");
const  humidity = document.getElementById("humidity");


const status = document.getElementById("status");


if(btnGetWeather) {
    btnGetWeather.addEventListener("click", (event) => {
        getData(input.value);
    });
}

async function getData(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`);

        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        description.value = data.weather[0].description;
        temp.value = `${(data.main.temp - 273.15).toFixed(1)}°C`;
        feelsLike.value = `${(data.main.feels_like - 273.15).toFixed(1)}°C`;
        humidity.value = `${data.main.humidity}%`;

        status.value = "Get Weather Sucesssful!";

    } catch (error) {
        status.value = `Error ${error}`;
        console.error('Fetch error: ' + error);
    }
}