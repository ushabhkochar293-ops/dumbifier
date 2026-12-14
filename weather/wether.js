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
    if(data.dt > data.sys.sunrise && data.dt < data.sys.sunset){
        weatherIcon.src = "./images/clouds.png";
        document.body.classList.add("bg-clouds")}
    else{
        weatherIcon.src = "./images/clouds-night.png";
        document.body.classList.add("bg-clouds-night");
    }
   }
 else if(data.weather[0].main == "Clear"){
   if(data.dt > data.sys.sunrise && data.dt < data.sys.sunset){
    weatherIcon.src = "./images/clear.png";
    document.body.classList.add("bg-clear");}
   else{
    weatherIcon.src = "./images/clear-night.png";
    document.body.classList.add("bg-clear-night");
   }
 }
 else if(data.weather[0].main == "Rain"){
    weatherIcon.src = "./images/rain.png";
    document.body.classList.add("bg-rain");
   }
 else if(data.weather[0].main == "Drizzle"){
   if(data.dt > data.sys.sunrise && data.dt < data.sys.sunset){
    weatherIcon.src ="./images/drizzle.png";
    document.body.classList.add("bg-drizzle");
   }
   else
   {
    weatherIcon.src = "./images/drizzle-night.png";
    document.body.classList.add("bg-drizzle-night");
   }
 }
 else if(data.weather[0].main == "Mist"){
   if(data.dt > data.sys.sunrise && data.dt < data.sys.sunset){
    weatherIcon.src = "./images/fog.png";
    document.body.classList.add("bg-mist");
   }
   else{
    weatherIcon.src = "./images/fog.png";
    document.body.classList.add("bg-mist-night");
   }}
   else if(data.weather[0].main == "Snow"){
      weatherIcon.src = "./images/snow.png";
      document.body.classList.add("bg-snow");
   }
   else if(data.weather[0].main == "Thunderstorm"){
      weatherIcon.src = "./images/thunderstorm.png";
      document.body.classList.add("bg-thunderstorm");
   }
   else if(data.weather[0].main == "Haze"){
      if(data.dt > data.sys.sunrise && data.dt < data.sys.sunset){
      weatherIcon.src = "./images/fog.png";
      document.body.classList.add("bg-haze");
   }
      else{
       weatherIcon.src = "./images/fog.png";
       document.body.classList.add("bg-haze-night");
      }
}
   else if(data.weather[0].main == "Smoke"){
      weatherIcon.src = "./images/fog.png";
      document.body.classList.add("bg-smoke");
   }
   else if(data.weather[0].main == "Fog"){
      if(data.dt > data.sys.sunrise && data.dt < data.sys.sunset){
      weatherIcon.src = "./images/fog.png";
      document.body.classList.add("bg-fog");}
      else{
      weatherIcon.src = "./images/fog.png";
      document.body.classList.add("bg-fog-night");
      }}
   else if(data.weather[0].main == "Sand"){
      if(data.dt > data.sys.sunrise && data.dt < data.sys.sunset){
      weatherIcon.src = "./images/sand.png";
      document.body.classList.add("bg-sand");
   }
   else{
      weatherIcon.src = "./images/sand.png";
      document.body.classList.add("bg-sand-night");
   }}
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
      weatherIcon.src = "./images/sand.png";
      document.body.classList.add("bg-dust");
   }
 document.querySelector(".weather").style.display = "block";
 document.querySelector(".error").style.display = "none";
}
}
serchbotton.addEventListener("click", ()=>{
 getweather(serchbox.value);})