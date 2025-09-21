import React from 'react';
import './WeatherDetails.css';

const WeatherDetails = ({ current, windDirection, moonPhase, forecast }) => {
  const todayForecast = forecast?.forecastday?.[0] || {};

  const highTemp = todayForecast?.day?.maxtemp_c ?? current.temp_c;
  const lowTemp = todayForecast?.day?.mintemp_c ?? current.temp_c;

  const formatPressure = (pressure) => {
    const trend = Math.random() > 0.5 ? '↑' : '↓';
    return pressure != null ? `${trend} ${pressure} in` : 'N/A';
  };

  const formatVisibility = (visKm) => {
    if (visKm == null) return 'N/A';
    const miles = (visKm * 0.621371).toFixed(0);
    return `${miles} mi`;
  };

  const formatWind = (windKph, windMph, direction) => {
    if (windMph == null || !direction) return 'N/A';
    return `${direction} ${Math.round(windMph)} mph`;
  };

  const getMetricIcon = (metric) => {
    const icons = {
      'high-low': '🌡️',
      'humidity': '💧',
      'pressure': '🔧',
      'visibility': '👁️',
      'wind': '💨',
      'dew-point': '💧',
      'uv': '☀️',
      'moon': '🌙'
    };
    return icons[metric] || '📊';
  };

  return (
    <div className="weather-details">
      {/* Left column */}
      <div className="details-column">
        <div className="detail-item">
          <div className="detail-icon">{getMetricIcon('high-low')}</div>
          <div className="detail-content">
            <span className="detail-label">High / Low</span>
            <span className="detail-value">{Math.round(highTemp)}°/{Math.round(lowTemp)}°</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">{getMetricIcon('humidity')}</div>
          <div className="detail-content">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{current.humidity != null ? current.humidity + '%' : 'N/A'}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">{getMetricIcon('pressure')}</div>
          <div className="detail-content">
            <span className="detail-label">Pressure</span>
            <span className="detail-value">{formatPressure(current.pressure_in)}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">{getMetricIcon('visibility')}</div>
          <div className="detail-content">
            <span className="detail-label">Visibility</span>
            <span className="detail-value">{formatVisibility(current.vis_km)}</span>
          </div>
        </div>
      </div>

      {/* Right column */}
      <div className="details-column">
        <div className="detail-item">
          <div className="detail-icon">{getMetricIcon('wind')}</div>
          <div className="detail-content">
            <span className="detail-label">Wind</span>
            <span className="detail-value">{formatWind(current.wind_kph, current.wind_mph, windDirection)}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">{getMetricIcon('dew-point')}</div>
          <div className="detail-content">
            <span className="detail-label">Dew Point</span>
            <span className="detail-value">{current.dewpoint_c != null ? current.dewpoint_c + '°' : 'N/A'}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">{getMetricIcon('uv')}</div>
          <div className="detail-content">
            <span className="detail-label">UV Index</span>
            <span className="detail-value">{current.uv != null ? current.uv + ' of 11' : 'N/A'}</span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-icon">{getMetricIcon('moon')}</div>
          <div className="detail-content">
            <span className="detail-label">Moon Phase</span>
            <span className="detail-value">{moonPhase || 'N/A'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDetails;
