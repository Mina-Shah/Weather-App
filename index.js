const input = document.querySelector('.input');
const search = document.querySelector('.search');
const cityName = document.querySelector('.city-name');
const temperature = document.querySelector('.temp');
const condition = document.querySelector('.cond');
const humidity = document.querySelector('.humid');
const windSpeed = document.querySelector('.wind');
const error = document.querySelector('.error');

const apiKey = "0901e7deaaff4ab992224543240508";

// Main function to fetch weather
const getWeatherData = async (city) => { // Parameters are used when a function needs different inputs each time.
    const apiURL = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try {
        let response = await fetch(apiURL);
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        let data = await response.json();

        if (data.error) {
            error.textContent = "City not found. Please try again.";
            cityName.textContent = "";
            temperature.textContent = "";
            condition.textContent = "";
            humidity.textContent = "";
            windSpeed.textContent = "";
            return;
        }

        // Display results
        cityName.textContent = data.location.name;
        temperature.textContent = data.current.temp_c + "°C";
        condition.textContent = data.current.condition.text;
        humidity.textContent = "Humidity: " + data.current.humidity + "%";
        windSpeed.textContent = "Wind Speed: " + data.current.wind_kph + " km/h";
        error.textContent = "";
    } catch (err) {
        error.textContent = "Something went wrong. Please try again.";
    }
};
// Button click
search.addEventListener('click', () => {
  const myCity = input.value.trim()
  if (myCity) {
    getWeatherData(myCity)
  } else {
    error.textContent = "Please enter a city name."
  }
})

// Enter key press
input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const myCity = input.value.trim()
    if (myCity) {
      getWeatherData(myCity)
    } else {
      error.textContent = "Please enter a city name."
    }
  }
})
