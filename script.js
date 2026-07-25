// Main function to fetch and display weather
async function getWeather(city = "Navi Mumbai") {
    try {
        // 1. Coordinates
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert("City not found! Please try another city.");
            return;
        }

        const { latitude, longitude, name } = geoData.results[0];

        // 2. Get weather data
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&timezone=auto`;
        
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        const current = weatherData.current;

        // Update weather display
        document.getElementById("cityName").textContent = `Weather in ${name}`;
        document.getElementById("temperature").textContent = Math.round(current.temperature_2m) + "°";
        document.getElementById("feelsLike").textContent = Math.round(current.apparent_temperature) + "°";
        document.getElementById("humidity").textContent = current.relative_humidity_2m + "%";
        document.getElementById("windSpeed").textContent = current.wind_speed_10m + " km/h";
        document.getElementById("weatherCode").textContent = getWeatherDescription(current.weather_code);
        // Simple weather icon (you can improve this later)
        document.getElementById("weatherIcon").textContent = getWeatherIcon(current.weather_code);

    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong. Please check your internet connection.");
    }
}

// weather icon func
function getWeatherIcon(code) {
    if (code === 0) return "☀️";
    if (code <= 3) return "⛅";
    if (code <= 48) return "☁️";
    if (code <= 67) return "🌧️";
    if (code <= 86) return "❄️";
    return "🌧️";
}
function getWeatherDescription(code) {
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code <= 9) return 'Foggy';
  if (code <= 19) return 'Drizzle';
  if (code <= 29) return 'Rain';
  if (code <= 39) return 'Snow';
  if (code <= 49) return 'Fog';
  if (code <= 59) return 'Drizzle';
  if (code <= 69) return 'Rain';
  if (code <= 79) return 'Snow';
  if (code <= 99) return 'Thunderstorm';
  return 'Unknown';
}

// Search Form
document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const city = document.getElementById("searchInput").value.trim();
    if (city) getWeather(city);
});

//Load default weather
getWeather("Navi Mumbai");