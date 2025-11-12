const apiKey = "c3e01c2de3629a654e12e91212d4ef94";

function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404" || data.cod === 404) {
        alert("City not found!");
        return;
      }

      document.getElementById("cityName").textContent = data.name;
      document.getElementById("temp").textContent = `🌡️ Temperature: ${data.main.temp} °C`;
      document.getElementById("weather").textContent = `☁️ Weather: ${data.weather[0].description}`;
    })
    .catch(error => {
      console.error("Error fetching weather data:", error);
      alert("Error fetching weather data!");
    });
}
