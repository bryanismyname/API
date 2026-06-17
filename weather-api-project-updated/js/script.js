
const button=document.getElementById('weatherBtn');
button.addEventListener('click',getWeather);
document.getElementById('locationSelect').addEventListener('change',getWeather);

async function getWeather(){
const city=document.getElementById('locationSelect').value;
document.getElementById('city').textContent='Loading...';
const apiKey='118c8df8389244a3b2c213734261606';
const url=`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
try{
const response=await fetch(url);
const data=await response.json();
document.getElementById('city').textContent=data.location.name;
document.getElementById('temp').textContent=`Temperature: ${data.current.temp_c} °C`;
document.getElementById('condition').textContent=data.current.condition.text;
document.getElementById('icon').src=data.current.condition.icon;
}catch(error){
document.getElementById('city').textContent='Unable to load weather data';
console.error(error);
}}
getWeather();
