var cityInput = document.getElementById("searchCity");

// Convert wind direction degrees to compass direction
function toCompass(deg) {
  if (deg === undefined || deg === null) return "N/A";
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

// ===== Real-time Chart (Chart.js) =====
var liveChart = null;
var liveChartTimerId = null;
var chartLabels = [];
var chartTemps = [];
var chartHumidities = [];
var chartPressures = [];
var currentSource = null; // { type: 'city', q: string } | { type: 'coords', lat: number, lon: number }

function initLiveChart() {
  if (liveChart || !document.getElementById('liveChart')) return;
  var ctx = document.getElementById('liveChart').getContext('2d');
  liveChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: chartLabels,
      datasets: [
        {
          label: 'Temperature (°C)',
          data: chartTemps,
          borderColor: 'rgba(255, 99, 132, 1)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          tension: 0.3,
          borderWidth: 2,
          pointRadius: 2,
        },
        {
          label: 'Humidity (%)',
          data: chartHumidities,
          borderColor: 'rgba(54, 162, 235, 1)',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          tension: 0.3,
          borderWidth: 2,
          pointRadius: 2,
        },
        {
          label: 'Pressure (hPa)',
          data: chartPressures,
          borderColor: 'rgba(255, 206, 86, 1)',
          backgroundColor: 'rgba(255, 206, 86, 0.2)',
          tension: 0.3,
          borderWidth: 2,
          pointRadius: 2,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          ticks: { color: '#fff' }
        },
        y: {
          ticks: { color: '#fff' }
        }
      },
      plugins: {
        legend: {
          labels: { color: '#fff' }
        }
      }
    }
  });
}

function addChartPoint(tempC, humidityPct, pressureHpa) {
  var nowLabel = new Date().toLocaleTimeString('en-US', { hour12: false });
  chartLabels.push(nowLabel);
  chartTemps.push(Math.round(tempC));
  chartHumidities.push(Math.round(humidityPct));
  chartPressures.push(Math.round(pressureHpa));

  var MAX_POINTS = 30;
  if (chartLabels.length > MAX_POINTS) {
    chartLabels.shift(); chartTemps.shift(); chartHumidities.shift(); chartPressures.shift();
  }

  if (liveChart) liveChart.update('none');
}

function clearChart() {
  chartLabels.length = 0;
  chartTemps.length = 0;
  chartHumidities.length = 0;
  chartPressures.length = 0;
  if (liveChart) liveChart.update('none');
}

function setCurrentSourceToCity(cityName) {
  currentSource = { type: 'city', q: cityName };
  startLiveUpdates();
}

function setCurrentSourceToCoords(lat, lon) {
  currentSource = { type: 'coords', lat: lat, lon: lon };
  startLiveUpdates();
}

function stopLiveUpdates() {
  if (liveChartTimerId) {
    clearInterval(liveChartTimerId);
    liveChartTimerId = null;
  }
}

function startLiveUpdates() {
  stopLiveUpdates();
  initLiveChart();
  fetchAndUpdateChart();
  liveChartTimerId = setInterval(fetchAndUpdateChart, 10000);
}

function fetchAndUpdateChart() {
  if (!currentSource) return;
  var apiKey = "50e63e641708a5c1feac51441ea769fd";
  var unit = "metric";
  var url;
  if (currentSource.type === 'city') {
    url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(currentSource.q)}&appid=${apiKey}&units=${unit}`;
  } else {
    url = `https://api.openweathermap.org/data/2.5/weather?lat=${currentSource.lat}&lon=${currentSource.lon}&appid=${apiKey}&units=${unit}`;
  }

  fetch(url)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => {
      if (!d || !d.main) return;
      addChartPoint(d.main.temp, d.main.humidity, d.main.pressure);
    })
    .catch(() => {});
}

var backgroundsList = [
  "day1.jpg",
  "day2.jpg",
  "day3.jpg",
  "day4.jpg",
  "day5.jpg",
  // "night1.jpg",
  // "night2.jpg",
  // "night3.jpg",
  // "night4.jpg",
  // "night5.jpg",
  "cloudy1.jpg",
  "cloudy2.jpg",
  "cloudy3.jpg",
  "cloudy4.jpg",
  "cloudy5.jpg",
  // "rainy1.jpg",
  // "rainy2.jpg",
  // "rainy3.jpg",
  // "rainy4.jpg",
  // "rainy5.jpg",
];

var randomBackground = backgroundsList[Math.floor(Math.random() * backgroundsList.length)];

document.body.style.background = "linear-gradient(rgba(0, 0, 0, 0.5),rgba(0, 0, 0, 0.5)) , url('media/" + randomBackground + "')";

let lastSearchTime = 0;
cityInput.addEventListener("keyup", function (event) {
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

    var cityInputValue = cityInput.value;

    var apiKey = "50e63e641708a5c1feac51441ea769fd"; // OpenWeatherMap API Key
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

          // Update live chart source and add the first point immediately
          initLiveChart();
          setCurrentSourceToCity(cityInputValue);
          addChartPoint(temperature, humidity, pressure);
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


document.getElementById("resetBtn").addEventListener("click", function (event) {
  event.preventDefault(); // Prevents page reload if reset button is <a>

  // Clear input field (correct ID is "searchCity")
  document.getElementById("searchCity").value = "";

  // Reset main weather display
  document.getElementById("locationName").textContent = "";
  document.getElementById("temperatureValue").textContent = "";
  document.getElementById("weatherType").textContent = "";

  // Reset additional weather details
  document.getElementById("realFeelAdditionalValue").textContent = "";
  document.getElementById("windSpeedAdditionalValue").textContent = "";
  document.getElementById("windDirectionAdditionalValue").textContent = "";
  document.getElementById("visibilityAdditionalValue").textContent = "";
  document.getElementById("pressureAdditionalValue").textContent = "";
  document.getElementById("maxTemperatureAdditionalValue").textContent = "";
  document.getElementById("minTemperatureAdditionalValue").textContent = "";
  document.getElementById("humidityAdditionalValue").textContent = "";
  document.getElementById("sunriseAdditionalValue").textContent = "";
  document.getElementById("sunsetAdditionalValue").textContent = "";

  // Clear forecast cards
  document.getElementById("forecast-container").innerHTML = "";

  // Optionally show default message
  document.getElementById("locationName").textContent = "Enter a city to get weather details";

  // Stop live updates and clear chart
  stopLiveUpdates();
  clearChart();
});

// GPS-based weather: desktop and mobile buttons
function getWeatherByCoords(lat, lon) {
  // show simple loader
  document.getElementById("locationName").textContent = "Fetching weather...";
  document.getElementById("temperatureValue").textContent = "";
  document.getElementById("weatherType").textContent = "";

  var apiKey = "50e63e641708a5c1feac51441ea769fd"; // OpenWeatherMap API Key
  var unit = "metric";
  var currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${unit}`;
  var forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=${unit}`;

  fetch(currentUrl)
    .then(res => {
      if (!res.ok) throw new Error("Network error");
      return res.json();
    })
    .then(data => {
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
      var timezoneOffset = data.timezone || 0;

      function formatLocalTime(unixSeconds, timezoneOffsetSeconds) {
        const localMillis = (unixSeconds + timezoneOffsetSeconds) * 1000;
        const date = new Date(localMillis);
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
      }

      const windSpeedKmh = Math.round(windSpeed * 3.6);

      document.getElementById("locationName").textContent = location;
      document.getElementById("temperatureValue").innerHTML = Math.round(temperature) + "<sup>o</sup>C";
      document.getElementById("weatherType").textContent = weatherType;
      document.getElementById("realFeelAdditionalValue").innerHTML = Math.round(realFeel) + "<sup>o</sup>C";
      document.getElementById("windSpeedAdditionalValue").textContent = windSpeedKmh + " km/h";
      document.getElementById("windDirectionAdditionalValue").textContent = toCompass(windDirection);
      document.getElementById("visibilityAdditionalValue").textContent = visibility + " km";
      document.getElementById("pressureAdditionalValue").textContent = pressure + " hPa";
      document.getElementById("maxTemperatureAdditionalValue").innerHTML = Math.round(maxTemperature) + "<sup>o</sup>C";
      document.getElementById("minTemperatureAdditionalValue").innerHTML = Math.round(minTemperature) + "<sup>o</sup>C";
      document.getElementById("humidityAdditionalValue").textContent = humidity + "%";
      document.getElementById("sunriseAdditionalValue").textContent = formatLocalTime(sunrise, timezoneOffset);
      document.getElementById("sunsetAdditionalValue").textContent = formatLocalTime(sunset, timezoneOffset);

      return fetch(forecastUrl);
    })
    .then(res => {
      if (!res.ok) throw new Error("Network error");
      return res.json();
    })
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
    .catch(() => {
      document.getElementById("locationName").textContent = "Could not get weather for your location.";
      document.getElementById("temperatureValue").textContent = "";
      document.getElementById("weatherType").textContent = "";
    });
}

function requestLocationAndFetch() {
  if (!('geolocation' in navigator)) {
    document.getElementById("locationName").textContent = "Geolocation not supported.";
    return;
  }
  document.getElementById("locationName").textContent = "Requesting location permission...";
  navigator.geolocation.getCurrentPosition(
    pos => {
      getWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      // Update live chart source and add the first point soon after fetch
      setCurrentSourceToCoords(pos.coords.latitude, pos.coords.longitude);
    },
    () => {
      document.getElementById("locationName").textContent = "Location permission denied.";
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}

// Desktop button
var useLocBtn = document.getElementById('useLocationBtn');
if (useLocBtn) {
  useLocBtn.addEventListener('click', function (e) {
    e.preventDefault();
    requestLocationAndFetch();
  });
}

// Mobile button
var mobileUseLocBtn = document.getElementById('mobileUseLocationBtn');
if (mobileUseLocBtn) {
  mobileUseLocBtn.addEventListener('click', function (e) {
    e.preventDefault();
    requestLocationAndFetch();
  });
}
