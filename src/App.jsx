import { useEffect, useState } from "react";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState(localStorage.getItem("lastCity") || "");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async (cityName) => {
    if (!cityName) return;

    try {
      const apiKey = "YOUR_OPENWEATHER_API_KEY";

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === "404") {
        setWeather(null);
        alert("City not found!");
        return;
      }

      setWeather(data);
      localStorage.setItem("lastCity", cityName);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (city) fetchWeather(city);
  }, []);

  return (
    <div className="app-container">
      <h1 className="title">Weather App</h1>

     <SearchBox
  city={city}
  setCity={setCity}
  onSearch={fetchWeather}
/>


      <WeatherCard weather={weather} />
    </div>
  );
}

export default App;
