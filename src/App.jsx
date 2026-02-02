import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [weather, setWeather] = useState(null);

  const [city, setCity] = useState('');

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  async function fetchWeather() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`
        https://api.openweathermap.org/data/2.5/weather?q=${city}&units=imperial&appid=${import.meta.env.VITE_WEATHER_API_KEY}
      `)

      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found. Please try again.");
        setLoading(false);
        return;
      }

      console.log("Weather data:", data);
      setWeather(data);
      setLoading(false);

    } catch (err) {
        setError(`Error: ${err.message}`);
        setLoading(false);
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    } 

    setCity('');
    fetchWeather();
  }
  
  async function fetchWeatherByCoords(lat, lon) {
    try {
      setLoading(true);
      setError(null);
      const response= await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=imperial&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
      );
      const data = await response.json();
      setWeather(data);
      setLoading(false);
    } catch (err) {
      setError(`Error: ${err.message}`);
      setLoading(false);
    }
  }
  
  useEffect(()  => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        fetchWeatherByCoords(lat, lon);
      },
      // eslint-disable-next-line
      (error) => {
        setError('Unable to get your location. Please search manually');
      }
    );
  },  []);
  
  return (
    <>
      <h1 className="title">Weather App</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <br />
        <br />
        <button type="submit">Get Weather</button>
        <br />
        <br />
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && weather && (
        <>
          <img 
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
            alt={weather.weather[0].description}
          />
          <h2>City: {weather.name}, {weather.sys.country}</h2>
          <p>Temperature: {weather.main.temp}°F</p>
          <p>Conditions: {weather.weather[0].description}</p>
          <p>Feels like: {weather.main.feels_like}</p>
          <p>Humidity: {weather.main.humidity}</p>
        </>
      )}
    </>
  )
}
