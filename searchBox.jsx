import { useState } from 'react';
export default function SearchBox({UpdateInfo}){
  let [city , setCity] = useState("");
  let [error , setError] = useState(false);
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "a175a1e94a03e154cb26ae2dd2e006df";

  let getWeatherInfo = async () =>{
    if (!city.trim()) {
      throw new Error("City name is required");
    }

    let respons = await fetch(`${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    if (!respons.ok) {
      throw new Error("Location not found");
    }

    let jsonRespons = await respons.json();
    return {
      city: jsonRespons.name,
      country: jsonRespons.sys?.country ?? "",
      timezone: jsonRespons.timezone,
      temp: jsonRespons.main.temp,
      tempMin: jsonRespons.main.temp_min,
      tempMax: jsonRespons.main.temp_max,
      humidity: jsonRespons.main.humidity,
      windSpeed: jsonRespons.wind.speed,
      visibility: jsonRespons.visibility,
      sunrise: jsonRespons.sys.sunrise,
      sunset: jsonRespons.sys.sunset,
      feelslike: jsonRespons.main.feels_like,
      weather: jsonRespons.weather[0].description,
      icon: jsonRespons.weather[0].icon,
    };
  };

  let handleChange = (evt) =>{
    setCity(evt.target.value);
  }

  let handleSubmit = async (evt) =>{
    evt.preventDefault();

    try{
      let newInfo = await getWeatherInfo();
      UpdateInfo(newInfo);
      setCity("");
      setError(false);
    }catch(err){
      setError(true);
    }
  };

  return (
    <div className="search-box">
      <h3 className="search-title">Search for Weather</h3>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          id="city"
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={handleChange}
          className="search-input"
        />
        <button type="submit" className="search-button">Search</button>
      </form>
      {error && <p className="search-error">City not found. Try another location.</p>}
    </div>
  )
}
