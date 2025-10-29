var cityInputMobile = document.getElementById("mobileSearchCity");

// Convert wind direction degrees to compass direction
function toCompass(deg) {
  if (deg === undefined || deg === null) return "N/A";
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

let lastSearchTime = 0;
cityInputMobile.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    // Debounce: prevent rapid consecutive searches
    const now = Date.now();
    if (now - lastSearchTime < 500) return;
    lastSearchTime = now;
    loader();
    function loader() {

      document.getElementById("locationName").innerHTML = "";
      document.getElementById("temperatureValue").innerHTML = "";
      document.getElementById("weatherType").innerHTML = "";

      const img1 = document.createElement("img");
      const img2 = document.createElement("img");
      const img3 = document.createElement("img");

      img1.id = "loader1";
      img2.id = "loader2";
      img3.id = "loader3";

      img1.src = "icons/loader.gif";
      img2.src = "icons/loader.gif";
      img3.src = "icons/loader.gif";

      const parentElement1 = document.getElementById("locationName");
      const parentElement2 = document.getElementById("temperatureValue");
      const parentElement3 = document.getElementById("weatherType");

      parentElement1.appendChild(img1);
      parentElement2.appendChild(img2);
      parentElement3.appendChild(img3);

      // document.getElementById("loader1").src = "icons/loader.gif";
      // document.getElementById("loader2").src = "icons/loader.gif";
      // document.getElementById("loader3").src = "icons/loader.gif";
    }

    var cityInputValue = cityInputMobile.value;

    var apiKey = "50e63e641708a5c1feac51441ea769fd"; // Open WeatherMap API Key
    var unit = "metric";
    var apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityInputValue}&appid=${apiKey}&units=${unit}`;

    if (cityInputValue != "") {
      async function getWeather() {
        try {
          var response = await fetch(apiUrl);
          if (!response.ok) {
            throw new Error('Network error');
          }
          var data = await response.json();

          if (data.message != "city not found" && data.cod != "404") {
          var location = data.name;
          var temperature = data.main.temp;
          var weatherType = data.weather[0].description;
          var realFeel = data.main.feels_like;
          var windSpeed = data.wind.speed;
          var windDirection = data.wind.deg;
          var visibility = data.visibility / 1000;
          var pressure = data.main.pressure;
          var maxTemperature = data.main.temp_max;
          var minTemperature = data.main.temp_min;
          var humidity = data.main.humidity;
          var sunrise = data.sys.sunrise;
          var sunset = data.sys.sunset;

          fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${cityInputValue}&appid=${apiKey}&units=metric`)
            .then(response => response.json())
            .then(data => {
              const forecastContainer = document.getElementById('forecast-container');

              forecastContainer.innerHTML = '';

              const dailyForecasts = {};
              data.list.forEach(entry => {
                const dateTime = new Date(entry.dt * 1000);
                const dayStart = new Date(dateTime.getFullYear(), dateTime.getMonth(), dateTime.getDate()).getTime();
                const displayDate = dateTime.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
                if (!dailyForecasts[dayStart]) {
                  dailyForecasts[dayStart] = {
                    dayKey: dayStart,
                    date: displayDate,
                    icon: `https://openweathermap.org/img/w/${entry.weather[0].icon}.png`,
                    maxTemp: -Infinity,
                    minTemp: Infinity,
                    weatherType: entry.weather[0].main
                  };
                }

                if (entry.main.temp_max > dailyForecasts[dayStart].maxTemp) {
                  dailyForecasts[dayStart].maxTemp = entry.main.temp_max;
                }
                if (entry.main.temp_min < dailyForecasts[dayStart].minTemp) {
                  dailyForecasts[dayStart].minTemp = entry.main.temp_min;
                }
              });

              Object.values(dailyForecasts)
                .sort((a, b) => a.dayKey - b.dayKey)
                .slice(0, 5)
                .forEach(day => {
                const forecastCard = document.createElement('div');
                forecastCard.classList.add('daily-forecast-card');

                forecastCard.innerHTML = `
        <p class="daily-forecast-date">${day.date}</p>
        <div class="daily-forecast-logo"><img class="imgs-as-icons" src="${day.icon}" alt="${day.weatherType}"></div>
        <div class="max-min-temperature-daily-forecast">
          <span class="max-daily-forecast">${Math.round(day.maxTemp)}<sup>o</sup>C</span>
          <span class="min-daily-forecast">${Math.round(day.minTemp)}<sup>o</sup>C</span>
        </div>
        <p class="weather-type-daily-forecast">${day.weatherType}</p>
      `;

                forecastContainer.appendChild(forecastCard);
              });
            })
            .catch(error => {
              console.error('Error fetching data:', error);
            });

          function formatLocalTime(unixSeconds, timezoneOffsetSeconds) {
            const localMillis = (unixSeconds + timezoneOffsetSeconds) * 1000;
            const date = new Date(localMillis);
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
          }

          const windSpeedKmh = Math.round(windSpeed * 3.6);
          const timezoneOffset = data.timezone || 0;

          document.getElementById("locationName").textContent = location;
          document.getElementById("temperatureValue").innerHTML = temperature + "<sup>o</sup>C";
          document.getElementById("weatherType").textContent = weatherType;
          document.getElementById("realFeelAdditionalValue").innerHTML = realFeel + "<sup>o</sup>C";
          document.getElementById("windSpeedAdditionalValue").textContent = windSpeedKmh + " km/h";
          document.getElementById("windDirectionAdditionalValue").textContent = toCompass(windDirection);
          document.getElementById("visibilityAdditionalValue").textContent = visibility + " km";
          document.getElementById("pressureAdditionalValue").textContent = pressure + " hPa";
          document.getElementById("maxTemperatureAdditionalValue").innerHTML = maxTemperature + "<sup>o</sup>C";
          document.getElementById("minTemperatureAdditionalValue").innerHTML = minTemperature + "<sup>o</sup>C";
          document.getElementById("humidityAdditionalValue").textContent = humidity + "%";
          document.getElementById("sunriseAdditionalValue").textContent = formatLocalTime(sunrise, timezoneOffset);
          document.getElementById("sunsetAdditionalValue").textContent = formatLocalTime(sunset, timezoneOffset);
        }
        else {
          document.getElementById("locationName").textContent = "City Not Found";
          document.getElementById("temperatureValue").textContent = "";
          document.getElementById("weatherType").textContent = "";
        }
        } catch (error) {
          document.getElementById("locationName").textContent = "Could not fetch weather. Try again.";
          document.getElementById("temperatureValue").textContent = "";
          document.getElementById("weatherType").textContent = "";
          console.error('Error:', error);
        }
      }

      getWeather();
    }
    else document.getElementById("locationName").textContent = "Enter a city name...";
  }
});