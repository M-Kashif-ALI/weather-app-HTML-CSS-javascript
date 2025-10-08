const apiKey = "f6709d38f3a900f76b352663285dfcf4"


async function fetchWeatherData (city) {
  try{
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)


    if (!response.ok) {
      throw new Error('Unable to fetch weather data')
    }

  const data = await response.json();
  

  updatWeatherUI(data)
  }
  catch (error) {
    console.error(error)
  }

}

const city = document.querySelector('.city')
const temp = document.querySelector('.temperature')
const windSpeed = document.querySelector('.wind-speed')
const humidity = document.querySelector('.humidity-lavel')
const description = document.querySelector('.description-text')
const date = document.querySelector('.date')

const descriptionIcon = document.querySelector('.description i')


function updatWeatherUI(data) {
  city.textContent = data.name;
  temp.textContent = `${Math.round(data.main.temp)}°C`;
  windSpeed.textContent = `${data.wind.speed} km/h`
  humidity.textContent = `${data.main.humidity}%`
  description.textContent = data.weather[0].description;

  const currentDate = new Date()

  date.textContent = currentDate.toDateString()

  const weatherIcon = getWeatherIconName(data.weather[0].main)
  descriptionIcon.innerHTML = `<i class="material-icons">${weatherIcon}</i>`
}


const formElement = document.querySelector('.search-form')
const inputElement = document.querySelector('.city-input')

formElement.addEventListener('submit', function (e) {
  e.preventDefault();

  const city = inputElement.value;

  if (city != '') {
    fetchWeatherData(city)
    inputElement.value = ''
  }
})


function getWeatherIconName(weatherCondition) {

  const iConMap = {
    Clear: 'wb_sunny',
    Clouds: 'wb_cloudy',
    Rain: 'umbrella',
    Thunderstorm: 'flash_on',
    Drizzle: 'grain',
    Snow: 'ac_unit',
    Mist: 'cloud',
    Smoke: 'cloud',
    Haze: 'cloud',
    Fog: 'cloud'
  }

  return iConMap[weatherCondition] || 'help'
}