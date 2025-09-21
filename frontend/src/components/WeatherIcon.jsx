import React from 'react'
import './WeatherIcon.css'

const WeatherIcon = ({ condition, icon, size = 'medium' }) => {

  const getWeatherEmoji = (conditionText) => {
    const condition = conditionText.toLowerCase()

    if (condition.includes('sunny') || condition.includes('clear')) {
      return '☀️'
    } else if (condition.includes('cloudy') || condition.includes('overcast')) {
      return '☁️'
    } else if (condition.includes('partly cloudy') || condition.includes('partially cloudy')) {
      return '⛅'
    } else if (condition.includes('rain') || condition.includes('shower')) {
      return '🌧️'
    } else if (condition.includes('thunderstorm') || condition.includes('storm')) {
      return '⛈️'
    } else if (condition.includes('snow') || condition.includes('blizzard')) {
      return '❄️'
    } else if (condition.includes('fog') || condition.includes('mist')) {
      return '🌫️'
    } else if (condition.includes('wind')) {
      return '💨'
    } else if (condition.includes('hail')) {
      return '🌨️'
    } else if (condition.includes('tornado')) {
      return '🌪️'
    } else {
      return '🌤️'
    }
  }


  const getSizeClass = (size) => {
    switch (size) {
      case 'small':
        return 'weather-icon-small'
      case 'large':
        return 'weather-icon-large'
      case 'medium':
      default:
        return 'weather-icon-medium'
    }
  }

  return (
    <div className={`weather-icon ${getSizeClass(size)}`}>
      {getWeatherEmoji(condition)}
    </div>
  )
}

export default WeatherIcon
