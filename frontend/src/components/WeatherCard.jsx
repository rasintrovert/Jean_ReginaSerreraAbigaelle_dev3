import React from 'react';
import WeatherIcon from './WeatherIcon';
import WeatherDetails from './WeatherDetails';
import SunArc from "./SunArc";
import './WeatherCard.css';

const WeatherCard = ({ data }) => {
  const { location, current, forecast } = data;

  const todayForecast = forecast?.forecastday?.[0] || {}; // forecast for today

  // Format local time
  const formatTime = (timeString) => {
    try {
      const date = new Date(timeString);
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZoneName: 'short'
      });
    } catch (error) {
      return timeString;
    }
  };

  // Day / Night temps and Sun/Moon info
  const dayTemp = Math.round(todayForecast.day?.maxtemp_c ?? current.temp_c);
  const nightTemp = Math.round(todayForecast.day?.mintemp_c ?? current.temp_c);
  const sunrise = todayForecast.astro?.sunrise ?? "6:49 am";
  const sunset = todayForecast.astro?.sunset ?? "8:04 pm";
  const moonPhase = todayForecast.astro?.moon_phase ?? "N/A";

  return (
    <div className="weather-app">
      {/* Main Card */}
      <div className="weather-main-card">
        <div className="weather-header">
          <h2 className="city-name">{location.name}, {location.region || location.country}</h2>
          <p className="current-time">As of {formatTime(location.localtime)}</p>
        </div>

        <div className="weather-hero">
          <div className="weather-main-content">
            <div className="temperature-section">
              <div className="main-temp">
                {Math.round(current.temp_c)}°
                <span className="condition-text">{current.condition.text}</span>

                <div className="day-night-temps">
                  <span className="day-temp">Day {dayTemp}°</span>
                  <span className="separator">•</span>
                  <span className="night-temp">Night {nightTemp}°</span>
                </div>
              </div>

              <div className="weather-condition">
                <WeatherIcon
                  condition={current.condition.text}
                  icon={current.condition.icon}
                  size="large"
                />
              </div>
            </div>
          </div>

          {/* Alerts Section */}
          <div className="weather-alerts">
            <div className="alert-button">
              <span className="alert-icon">!</span>
              <span className="alert-text">RIP CURRENT STATE...</span>
              <span className="alert-more">+1 MORE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Details Card */}
      <div className="weather-details-card">
        <h3 className="details-title">Weather Today in {location.name}, {location.region || location.country}</h3>

        <div className="feels-like-section">
          <div className="feels-like-info">
            <span className="feels-like-label">Feels Like</span>
            <span className="feels-like-temp">{Math.round(current.feelslike_c)}°</span>
          </div>

          <SunArc sunrise={sunrise} sunset={sunset} />
        </div>

        <WeatherDetails
          current={current}
          windDirection={current.wind_dir}
          moonPhase={moonPhase}
          forecast={forecast}
        />
      </div>
    </div>
  );
};

export default WeatherCard;
