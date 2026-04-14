export default function InfoBox({Info}) {
  const iconUrl = Info.icon
    ? `https://openweathermap.org/img/wn/${Info.icon}@2x.png`
    : null;
  const imageUrl = Info.city
    ? `https://source.unsplash.com/featured/420x280/?${encodeURIComponent(Info.city)}`
    : null;

  const getLocalTime = () => {
    const utc = Date.now() + new Date().getTimezoneOffset() * 60000;
    const cityTime = new Date(utc + (Info.timezone ?? 0) * 1000);
    return cityTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatHour = (unix) =>
    new Date((unix + (Info.timezone ?? 0)) * 1000)
      .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const weatherMood = Info.temp >= 30
    ? 'Hot and sunny vibes'
    : Info.temp >= 20
      ? 'Perfect weather for adventures'
      : Info.temp >= 10
        ? 'Fresh air and chill tones'
        : 'Cozy cool weather';

  return (
    <div className="info-box">
      <div className="info-media">
        {imageUrl ? (
          <img src={imageUrl} alt={`${Info.city} view`} className="location-image" />
        ) : null}
        <div className="info-badges">
          {iconUrl ? (
            <img src={iconUrl} alt={Info.weather} className="weather-icon" />
          ) : null}
          <div className="location-badge">
            📍 {Info.city}{Info.country ? `, ${Info.country}` : ""}
          </div>
          <div className="time-badge">Local {getLocalTime()}</div>
        </div>
      </div>

      <div className="info-details">
        <h2>{Info.city}</h2>
        <p className="weather-description">{Info.weather}</p>
        <p className="weather-mood">{weatherMood}</p>

        <div className="weather-grid">
          <div>
            <span className="weather-label">Temperature</span>
            <strong>{Info.temp}&deg;C</strong>
          </div>
          <div>
            <span className="weather-label">Feels like</span>
            <strong>{Info.feelslike}&deg;C</strong>
          </div>
          <div>
            <span className="weather-label">Wind speed</span>
            <strong>{Info.windSpeed} m/s</strong>
          </div>
          <div>
            <span className="weather-label">Visibility</span>
            <strong>{Info.visibility / 1000} km</strong>
          </div>
          <div>
            <span className="weather-label">Sunrise</span>
            <strong>{formatHour(Info.sunrise)}</strong>
          </div>
          <div>
            <span className="weather-label">Sunset</span>
            <strong>{formatHour(Info.sunset)}</strong>
          </div>
        </div>
      </div>
    </div>
  )
}
