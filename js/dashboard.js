const apiKey = "fb64c5f33cab4e2dbc064118263006";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("icon");
const forecast = document.getElementById("forecast");

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city===""){
        alert("Please enter a city name");
        return;
    }

    getWeather(city);

});

cityInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){
        getWeather(cityInput.value.trim());
    }

});

async function getWeather(city){

    try{

        const url=`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`;

        const response=await fetch(url);

        const data=await response.json();

        if(data.error){
            alert(data.error.message);
            return;
        }

        cityName.innerText=`${data.location.name}, ${data.location.country}`;

        temperature.innerText=`${data.current.temp_c}°C`;

        condition.innerText=data.current.condition.text;

        humidity.innerText=`${data.current.humidity}%`;

        wind.innerText=`${data.current.wind_kph} km/h`;

        icon.src="https:"+data.current.condition.icon;

        forecast.innerHTML="";

        data.forecast.forecastday.forEach(day=>{

            forecast.innerHTML+=`

            <div class="forecast-card">

                <h3>${day.date}</h3>

                <img src="https:${day.day.condition.icon}">

                <p>${day.day.avgtemp_c}°C</p>

                <p>${day.day.condition.text}</p>

            </div>

            `;

        });

        changeBackground(data.current.condition.text);

    }

    catch(error){

        alert("Something went wrong!");

    }

}

function changeBackground(weather){

    weather=weather.toLowerCase();

    if(weather.includes("sun")){

        document.body.style.backgroundImage=
        "linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1600&q=80')";

    }

    else if(weather.includes("rain")){

        document.body.style.backgroundImage=
        "linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=1600&q=80')";

    }

    else if(weather.includes("cloud")){

        document.body.style.backgroundImage=
        "linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url('https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=80')";

    }

    else if(weather.includes("snow")){

        document.body.style.backgroundImage=
        "linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url('https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1600&q=80')";

    }

}