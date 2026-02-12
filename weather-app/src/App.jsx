import { useState } from "react";

const API_KEY = "a4bdaf66f3434b18a7753835261202"; // your WeatherAPI key

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;

    try {
      setError("");
      setWeather(null);

      const encodedCity = encodeURIComponent(city);

      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodedCity}`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError("City not found or API error");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌤️ Weather Dashboard</h1>

      <input
        type="text"
        placeholder="Enter city name (e.g. London)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={fetchWeather} style={{ marginLeft: "10px" }}>
        Get Weather
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2>{weather.location.name}, {weather.location.country}</h2>
          <p>🌡️ Temperature: {weather.current.temp_c} °C</p>
          <p>💧 Humidity: {weather.current.humidity} %</p>
          <p>💨 Wind Speed: {weather.current.wind_kph} km/h</p>
          <p>☁️ Condition: {weather.current.condition.text}</p>
        </div>
      )}
    </div>
  );
}

export default App;
