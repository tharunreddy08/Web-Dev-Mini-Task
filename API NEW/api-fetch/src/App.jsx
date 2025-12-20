import { useState } from "react";

const App = () => {
  const [weather, setWeather] = useState(null);

  const MakeApiCall = async () => {
    const url =
      "https://api.weatherapi.com/v1/current.json?key=c77a5452bde5497aa0842946252107&q=Chennai";
    try {
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      setWeather(data); // store full weather response
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  return (
    <div>
      <h1>Fetching Weather API</h1>
      <button onClick={MakeApiCall}>Get Weather</button>

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2>{weather.location.name}, {weather.location.region}</h2>
          <h3>Temperature: {weather.current.temp_c}°C</h3>
          <p>Condition: {weather.current.condition.text}</p>
          <img src={weather.current.condition.icon} alt="weather icon" />
          <p>Humidity: {weather.current.humidity}%</p>
          <p>Wind: {weather.current.wind_kph} kph</p>
        </div>
      )}
    </div>
  );
};

export default App;