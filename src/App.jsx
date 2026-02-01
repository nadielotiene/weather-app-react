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

    fetchWeather()
  }

  // useEffect(()  => {
  //   // eslint-disable-next-line
  //   fetchWeather();
  // },  [])

  return (
    <>
      <h1 className="title">Weather App</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button type="submit">Get Weather</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && weather && (
        <>
          <h2>City: {weather.name}</h2>
          <p>Temperature: {weather.main.temp}°F</p>
          <p>Conditions: {weather.weather[0].description}</p>
        </>
      )}
    </>
  )
}
