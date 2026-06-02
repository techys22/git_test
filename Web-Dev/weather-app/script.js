const API_KEY = '0c0daf036d41d31e95e6a936afb76a87'; // Paste your key!
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherCard = document.getElementById('weather-card');
const errorDiv = document.getElementById('error');
const loadingDiv = document.getElementById('loading');

async function getWeather(city) {
    loadingDiv.style.display = 'block';
    weatherCard.style.display = 'none';
    errorDiv.style.display = 'none';

    try {
        const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if(!response.ok) throw new Error('City not found!');

        const data = await response.json();
        displayWeather(data);

    } catch(error) {
        errorDiv.textContent = error.message;
        errorDiv.style.display = 'block';
    } finally {
        loadingDiv.style.display = 'none';
    }
}

function displayWeather(data) {
    document.getElementById('city-name').textContent =
        `${data.name}, ${data.sys.country}`;

    document.getElementById('temperature').textContent =
        `${Math.round(data.main.temp)}°C`;

    document.getElementById('description').textContent =
        data.weather[0].description;

    document.getElementById('humidity').textContent =
        `${data.main.humidity}%`;

    document.getElementById('wind').textContent =
        `${data.wind.speed} m/s`;

    document.getElementById('feels-like').textContent =
        `${Math.round(data.main.feels_like)}°C`;

    weatherCard.style.display = 'block';
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if(city) getWeather(city);
});

cityInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') {
        const city = cityInput.value.trim();
        if(city) getWeather(city);
    }
});

// Load Delhi by default
getWeather('Delhi');