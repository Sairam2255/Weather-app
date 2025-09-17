import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const apiKey = "8da14765b74ee76a35806785100d172d"; // Replace with your OpenWeatherMap API key

  // Function to fetch weather by city name
  const getWeather = async (cityName) => {
    if (!cityName) return;

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
      );
      setWeather(response.data);
      setError("");
    } catch (err) {
      setError("City not found!");
      setWeather(null);
    }
  };

  // Function to fetch weather by latitude & longitude
  const getWeatherByCoords = async (lat, lon) => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );
      setWeather(response.data);
      setError("");
    } catch (err) {
      setError("Could not fetch weather data.");
      setWeather(null);
    }
  };

  // Detect user location on load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          getWeatherByCoords(latitude, longitude);
        },
        (err) => {
          console.log("Geolocation not allowed, enter city manually.");
        }
      );
    }
  }, []);

  const getBackground = () => {
    if (!weather) return "app";
    const main = weather.weather[0].main.toLowerCase();
    if (main.includes("cloud")) return "app cloudy";
    if (main.includes("rain")) return "app rainy";
    if (main.includes("clear")) return "app sunny";
    if (main.includes("snow")) return "app snowy";
    return "app";
  };

  return (
    <div className={getBackground()}>
      <div className="container">
        <h1>Weather App</h1>
        <div className="search">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={() => getWeather(city)}>Get Weather</button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>
            <img
              src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />
            <p className="temp">{Math.round(weather.main.temp)}°C</p>
            <p>{weather.weather[0].main}</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} m/s</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
