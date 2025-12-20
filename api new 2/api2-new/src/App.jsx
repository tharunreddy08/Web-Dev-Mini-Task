import { useState } from "react";

const districts = [
  "Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Vellore",
  "Thanjavur", "Erode", "Tirunelveli", "Thoothukudi", "Dindigul", "Krishnagiri",
  "Namakkal", "Dharmapuri", "Karur", "Sivagangai", "Virudhunagar", "Ramanathapuram",
  "Nagapattinam", "Thiruvarur", "Perambalur", "Ariyalur", "Pudukkottai", "Theni",
  "Nilgiris", "Kanyakumari", "Tenkasi", "Ranipet", "Tirupattur", "Chengalpattu",
  "Kallakurichi", "Villupuram", "Tiruvannamalai", "Thiruvallur", "Kancheepuram", "Mayiladuthurai"
];

const App = () => {
  const [weatherData, setWeatherData] = useState([]);

  const fetchWeatherForDistricts = async () => {
    const key = "c772107"; // your WeatherAPI key
    const requests = districts.map(district =>
      fetch(https://api.weatherapi.com/v1/current.json?key=${key}&q=${district})
        .then(res => res.json())
        .then(data => ({ district, data }))
        .catch(error => ({ district, error }))
    );

    const results = await Promise.all(requests);
    setWeatherData(results);
  };

  return (
    <div>
      <h1>Rainy Districts in Tamil Nadu</h1>
      <button onClick={fetchWeatherForDistricts}>Fetch Weather</button>

      <div style={{ marginTop: "20px" }}>
        {weatherData.map(({ district, data, error }) => {
          if (error) return <p key={district}>{district}: Error fetching data</p>;
          const condition = data.current.condition.text.toLowerCase();
          if (!condition.includes("rain")) return null;

          return (
            <div key={district} style={{ marginBottom: "20px", padding: "10px", border: "1px solid #ccc" }}>
              <h2>{data.location.name}, {data.location.region}</h2>
              <h3>Temperature: {data.current.temp_c}°C</h3>
              <p>Condition: {data.current.condition.text}</p>
              <img src={data.current.condition.icon} alt="weather icon" />
              <p>Humidity: {data.current.humidity}%</p>
              <p>Wind: {data.current.wind_kph} kph</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;