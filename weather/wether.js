const apikey = "dbafbf8b7ea29f4f3058c702551d94d0";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
const serchbox = document.getElementById("city");
const serchbotton =document.getElementById("searchbtn");
const weatherIcon = document.querySelector(".weather-icon");
 async function getweather(city){
    const response = await fetch(apiurl +city + `&appid=${apikey}`)
    if(response.status == 404){
      document.querySelector(".error").style.display = "block";
      document.querySelector(".weather").style.display = "none";
    } 
    else{
    var data = await response.json();
    
    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temparature").innerHTML = Math.round(data.main.temp) +"°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity +"%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
    document.body.className="";
 if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "./images/clouds.png";
        document.body.classList.add("bg-clouds")
   }
 else if(data.weather[0].main == "Clear"){
    weatherIcon.src = "./images/clear.png";
    document.body.classList.add("bg-clear");
   }
 else if(data.weather[0].main == "Rain"){
    weatherIcon.src = "./images/rain.png";
    document.body.classList.add("bg-rain");
   }
 else if(data.weather[0].main == "Drizzle"){
    weatherIcon.src ="./images/drizzle.png";
    document.body.classList.add("bg-drizzle");
   }
 else if(data.weather[0].main == "Mist"){
    weatherIcon.src = "./images/mist.png";
    document.body.classList.add("bg-mist");
   }
   else if(data.weather[0].main == "Snow"){
      weatherIcon.src = "./images/snow.png";
      document.body.classList.add("bg-snow");
   }
   else if(data.weather[0].main == "Thunderstorm"){
      weatherIcon.src = "./images/thunderstorm.png";
      document.body.classList.add("bg-thunderstorm");
   }
   else if(data.weather[0].main == "Haze"){
      weatherIcon.src = "./images/haze.png";
      document.body.classList.add("bg-haze");
   }
   else if(data.weather[0].main == "Smoke"){
      weatherIcon.src = "./images/smoke.png";
      document.body.classList.add("bg-smoke");
   }
   else if(data.weather[0].main == "Fog"){
      weatherIcon.src = "./images/fog.png";
      document.body.classList.add("bg-fog");}
   else if(data.weather[0].main == "Sand"){
      weatherIcon.src = "./images/sand.png";
      document.body.classList.add("bg-sand");
   }
   else if(data.weather[0].main == "Ash"){
      weatherIcon.src = "./images/ash.png";
      document.body.classList.add("bg-ash");
   }
   else if(data.weather[0].main == "Squall"){
      weatherIcon.src = "./images/squall.png";
      document.body.classList.add("bg-squall");
   }
   else if(data.weather[0].main == "Tornado"){
      weatherIcon.src = "./images/tornado.png";
      document.body.classList.add("bg-tornado");
   }
   else if(data.weather[0].main == "Dust"){
      weatherIcon.src = "./images/dust.png";
      document.body.classList.add("bg-dust");
   }
 document.querySelector(".weather").style.display = "block";
 document.querySelector(".error").style.display = "none";
}
}
serchbotton.addEventListener("click", ()=>{
 getweather(serchbox.value);})