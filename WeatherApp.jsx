import SearchBox from "./searchBox"
import InfoBox from "./infoBox"
import { useState } from "react"

export default function WeatherApp(){
  const [weatherInfo , setWeatherInfo] = useState({
    city: "New Delhi",
    country: "IN",
    timezone: 19800,
    feelslike: 24.05,
    temp: 25.05,
    tempMin: 25.05,
    tempMax: 25.05,
    humidity: 47,
    windSpeed: 4.1,
    visibility: 6000,
    sunrise: 1713242400,
    sunset: 1713289800,
    weather: "haze",
    icon: "50d"
  })

  let updateInfo = (newInfo) =>{
    setWeatherInfo(newInfo);
  }

  return (
    <section className="weather-app">
      <header className="weather-header">
        <p className="weather-tag">Classic Weather Dashboard</p>
        <h1>Weather App by Mr. Atanu Koley</h1>
        <p className="weather-subtitle">
          Search any city and get the current temperature, humidity, and conditions.
        </p>
      </header>

      <div className="weather-card">
        <SearchBox UpdateInfo={updateInfo}/>
        <InfoBox Info={weatherInfo}/>
      </div>

      <footer className="weather-footer">
        <p>Built for a polished classic front-end experience.</p>
      </footer>
    </section>
  )
}
