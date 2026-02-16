import { useState } from "react";

const API_KEY = "a4bdaf66f3434b18a7753835261202"; 

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
      );

      const data = await response.json();

      if (data.error) {
        setError("City not found!");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌤️ Weather Dashboard</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", width: "200px" }}
      />

      <button
        onClick={getWeather}
        style={{ padding: "8px 12px", marginLeft: "10px" }}
      >
        Search
      </button>

      {loading && <p>Loading...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2>{weather.location.name}</h2>
          <p>🌡️ Temperature: {weather.current.temp_c}°C</p>
          <p>💧 Humidity: {weather.current.humidity}%</p>
          <p>💨 Wind Speed: {weather.current.wind_kph} kph</p>
          <p>☁️ Condition: {weather.current.condition.text}</p>
        </div>
      )}
    </div>
  );
}

export default App;
