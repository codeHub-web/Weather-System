//const url = 'https://api.openweathermap.org/data/2.5/weather?lat=52.52&lon=13.41&appid=45b53873b0955a3cc7c6eabe834fffd4';


document.addEventListener("DOMContentLoaded", ()=> {


if (navigator.geolocation){
  navigator.geolocation.getCurrentPosition(
  position => {
    const {latitude, longitude} = position.coords;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=45b53873b0955a3cc7c6eabe834fffd4&units=metric`;
    fetch(url)
   .then(resp => {
     return resp.json();
   })
   .then(data => {
     document.getElementById('location-name').textContent = (data.name);
     var sec = (data.dt);
     var date = new Date(sec * 1000);
     var date2 = date.toDateString(date);
     var timestr = date.toLocaleTimeString();
     document.getElementById('location-date').textContent = (date2);
     document.getElementById('location-time').textContent = (timestr);
     document.getElementById('location-forecast').textContent = (data.main.temp) + `°C`;
     document.getElementById('humidity').textContent = (data.main.humidity) + `%`;
     document.getElementById('wind').textContent = (data.wind.speed) + `km/h`;
     let img = document.getElementById('image');
     let testData = document.getElementById('test');

     let icon = data.weather[0].icon;
     let iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
     img.src = iconUrl;
     
     data.list.forEach(list => {
       console.log(list[i]);
     });

   }).catch(error => {
       console.error('Error:', error);
   })

  },
  error =>{
    console.error('Error:', error);
  }
)
}
})


const loadCity = () => {
const apiKey = '45b53873b0955a3cc7c6eabe834fffd4';
let searchValue = document.getElementById('search-bar');

if (searchValue.value == ""){
  alert("Enter a city!");
}

let city = searchValue.value;

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
let locationName = document.getElementById('location-name');
let time = document.getElementById('location-time');
let forecast = document.getElementById('location-forecast');
let humidity = document.getElementById('humidity');
let windY = document.getElementById('wind');
let img = document.getElementById('image');
let testData = document.getElementById('test');


const getData = () =>{
   fetch(url)
   .then(resp => {
     return resp.json();
   })
   .then(data => {
     locationName.textContent = (data.name);
     var sec = (data.dt);
     var date = new Date(sec * 1000);
     var date2 = date.toDateString(date);
     var timestr = date.toLocaleTimeString();

    if (data.cod == 404) {
    img.src = "";
    locationName.textContent = "City Does not exist";
    forecast.textContent = "";
    document.getElementById('location-date').textContent = "";
    document.getElementById('location-time').textContent = "";
    humidity.textContent = "";
    windY.textContent = "";

    setTimeout(() => {
        locationName.textContent = "Enter a Valid City";
        document.getElementById('location-date').textContent = "";
        document.getElementById('location-time').textContent = "";
        humidity.textContent = "";
        windY.textContent = "";
    }, 3000);
}


     document.getElementById('location-date').textContent = (date2);
     document.getElementById('location-time').textContent = (timestr);
     forecast.textContent = JSON.stringify(data.main.temp) + `°C`;
     humidity.textContent = JSON.stringify(data.main.humidity) + `%`;
     windY.textContent = JSON.stringify(data.wind.speed) + `km/h`;
     
     let icon = data.weather[0].icon;
     let iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
     img.src = iconUrl;
     testData.textContent = JSON.stringify(data);
     console.log(testData);
   }).catch(error => {
       console.error('Error:', error);
   })
  }

  getData(url);
}

// For 5 day forecast, use 'forecast' in URL, ex. https://api.openweathermap.org/data/2.5/forecast?q=Johannesburg&appid=45b53873b0955a3cc7c6eabe834fffd4&units=metric`
// Normal URL: `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
// Find a way to iterate through object, and put needed elements in output