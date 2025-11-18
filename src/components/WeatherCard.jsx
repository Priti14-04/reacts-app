import React from "react";
import "../styles/WeatherCard.css";

function WeatherCard({ weather }) {

  // Prevent runtime crashes
  if (
    !weather ||
    !weather.main ||
    !weather.weather ||
    !weather.sys ||
    !weather.wind
  ) {
    return (
      <div className="weather-card empty">
        🌤️ Search for a city to see the weather
      </div>
    );
  }

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{weather.name}</h2>
        <p className="country">{weather.sys.country}</p>
      </div>

      <div className="weather-body">
        <div className="weather-icon-container">
          <img
            className="weather-icon"
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
            alt="weather icon"
          />
        </div>

        <div className="weather-details">
          <div className="temperature-section">
            <div className="temperature">{Math.round(weather.main.temp)}°C</div>
            <div className="condition">{weather.weather[0].main}</div>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <div className="label">Humidity</div>
              <div className="value">{weather.main.humidity}%</div>
            </div>

            <div className="info-item">
              <div className="label">Wind</div>
              <div className="value">{weather.wind.speed} m/s</div>
            </div>

            <div className="info-item">
              <div className="label">Pressure</div>
              <div className="value">{weather.main.pressure} hPa</div>
            </div>

            <div className="info-item">
              <div className="label">Feels Like</div>
              <div className="value">{Math.round(weather.main.feels_like)}°C</div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
