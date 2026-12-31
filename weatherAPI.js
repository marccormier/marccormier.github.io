/*
Weather banner img src
https://www.google.com/imgres?q=weather%20banner%20&imgurl=https%3A%2F%2Fimg.magnific.com%2Fpremium-photo%2Fbanner-with-sun-rainy-cloud-icons-weather-forecast-watercolor-illustration-isolated_672941-75.jpg&imgrefurl=https%3A%2F%2Fwww.magnific.com%2Fpremium-photo%2Fbanner-with-sun-rainy-cloud-icons-weather-forecast-watercolor-illustration-isolated_42622420.htm&docid=xyItMzB9efiilM&tbnid=g4Y_CL8yk7aRCM&vet=12ahUKEwiyz8Tgoa2YAxXRLzQIHRyfJWMQnPAOegUI8wQQAA..i&w=626&h=223&hcb=2&itg=1&ved=2ahUKEwiyz8Tgoa2YAxXRLzQIHRyfJWMQnPAOegUI8wQQAA
*/
const weatherBoxStyleString = ".weather-box {cursor:pointer;position:absolute; top:1px; right:4px; z-index:100; width: 320px; padding: 20px; border-radius: 16px; background: linear-gradient(135deg, #1e3c72, #2a5298); color: #ffffff; font-family: system-ui, -apple-system, sans-serif; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);}.weather-header {display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;} .weather-city {margin: 0; font-size: 1.25rem; font-weight: 600;} .weather-condition {font-size: 0.9rem; opacity: 0.9;} .weather-temp {font-size: 3rem; font-weight: 700; line-height: 1.1; margin: 8px 0 16px;} .weather-details {display: flex; justify-content: space-between; border-top: 1px solid rgba(255, 255, 255, 0.25); padding-top: 12px; font-size: 0.875rem;} .weather-details span {display: block; opacity: 0.8; font-size: 0.75rem;} .hidden {display: none;} .showed {display: block;} #weatherImg{cursor:pointer;position:absolute;top:3px;right:4px;width:100px;height:auto;}";
const weatherBoxStyle = document.createElement('style');
document.head.appendChild(weatherBoxStyle);
weatherBoxStyle.innerHTML=weatherBoxStyleString;
const APIKEY = "d54b108e96c80d6717d844eba8dad9a6",
URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const weatherImg = document.createElement('img');
weatherImg.src="img/weatherAPI.png";
weatherImg.id="weatherImg";
document.body.appendChild(weatherImg);
weatherImg.addEventListener("click", showWeather)
function showWeather() {
/*    weatherCity.innerHTML=data.name+", QC"; */
  weatherBox.setAttribute("class", "weather-box")
  weatherImg.setAttribute("class", "hidden")
};
const weatherBox = document.createElement('div');
weatherBox.setAttribute("class", "hidden");
document.body.appendChild(weatherBox);
weatherBox.addEventListener('click', closeWeather);
function closeWeather() {
  weatherBox.setAttribute("class", "hidden")
  weatherImg.setAttribute("class", "showed")
};
const weatherHeader = document.createElement('div');
weatherHeader.setAttribute('class', 'weather-header');
weatherBox.appendChild(weatherHeader);
const weatherCity = document.createElement('h2');
weatherCity.setAttribute('class', 'weather-city');
weatherHeader.appendChild(weatherCity);
const weatherCondition = document.createElement('span');
weatherCondition.setAttribute('class', 'weather-condition');
weatherHeader.appendChild(weatherCondition);
const weatherTemp = document.createElement('div');
weatherTemp.setAttribute('class', 'weather-temp');
weatherBox.appendChild(weatherTemp);
const weatherDetails = document.createElement('div');
weatherDetails.setAttribute('class', 'weather-details');
weatherBox.appendChild(weatherDetails);
const div1 = document.createElement('div');
weatherDetails.appendChild(div1);
const weatherFeelLike = document.createElement('span');
weatherFeelLike.textContent="Feels like";
div1.appendChild(weatherFeelLike);
const weatherFeelsLike = document.createElement('strong');
div1.appendChild(weatherFeelsLike);
const div2 = document.createElement('div');
weatherDetails.appendChild(div2);
const weatherHumidity = document.createElement('span');
weatherHumidity.textContent="Humidity";
div2.appendChild(weatherHumidity);
const weatherHumidityData = document.createElement('strong');
div2.appendChild(weatherHumidityData);
const div3 = document.createElement('div');
weatherDetails.appendChild(div3);
const weatherWind = document.createElement('span');
weatherWind.textContent="Wind";
div3.appendChild(weatherWind);
const weatherWindData = document.createElement('strong');
div3.appendChild(weatherWindData);
const div4 = document.createElement('div');
weatherDetails.appendChild(div4);
const weatherPressure = document.createElement('span');
weatherPressure.textContent="Pressure";
div4.appendChild(weatherPressure);
const weatherPressureData = document.createElement('strong');
div4.appendChild(weatherPressureData);

const div5 = document.createElement('div');
weatherBox.appendChild(div5);
const paragliderLaunchWeather = document.createElement('strong');
div5.appendChild(paragliderLaunchWeather);
/*
let weatherCityData;
fetch('https://ipinfo.io/json?callback') .then(function(response) {
  response.text().then(function(text) {
    weatherCityData = text.toString().slice(84, -194);
    weatherCity.textContent=weatherCityData;
  });
});
*/
async function checkWeather(city = 'Montréal'){
    const res = await fetch(URL + city + `&appid=${APIKEY}`);
    let data = await res.json();
//  console.log(data);
//  weatherCity.textContent=weatherCityData;
    weatherCity.textContent=data.name;
    weatherCondition.textContent=data.weather[0].description;
    weatherTemp.textContent=data.main.temp.toString().split(".", 1)+"°C";
    weatherFeelsLike.innerHTML=data.main.feels_like.toString().split(".", 1)+"°C"+
    "<p style='font-size:11px;font-weight:normal;'>Min : "+data.main.temp_min.toString().split(".", 1)+"°C<br>Max : "+data.main.temp_max.toString().split(".", 1)+"°C";
    weatherHumidityData.textContent=data.main.humidity+"%";
    weatherWindData.innerHTML=data.wind.deg.toString().split(".", 1)+"°<br>"+
    data.wind.speed.toString().split(".", 1)+" Km/h";
    weatherPressureData.innerHTML=data.main.pressure+"<p style='font-size:11px;font-weight:normal;'>(hPa / mb)</p>";
    paragliderLaunchWeather.innerHTML = `<center><a href="weatherAPI/index.html" target="_blank" style="color:pink;">Paraglider Launch Weather</a></center>`;
  }
checkWeather();