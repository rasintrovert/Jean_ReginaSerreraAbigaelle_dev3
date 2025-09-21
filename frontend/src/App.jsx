import React, { useState, useEffect } from 'react'
import WeatherCard from './components/WeatherCard'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const city = 'Port-au-Prince' // Ville par défaut (fixée)

  
  const fetchWeatherData = async () => {
    try {
      setLoading(true)
      setError(null)

      console.log(`🌤️ Fetching weather for: ${city}`)

      const response = await fetch(`http://localhost:5000/api/weather?city=${encodeURIComponent(city)}`)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      setWeatherData(data)
      console.log('✅ Weather data loaded successfully:', data)

    } catch (err) {
      console.error('❌ Error fetching weather data:', err.message)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

 
  useEffect(() => {
    fetchWeatherData()
  }, []) 

  return (
    <div className="app">
      <header className="app-header">
        <h1>Weather App</h1>
      </header>

      <main className="app-main">
        {loading && <LoadingSpinner />}

        {error && (
          <ErrorMessage
            message={error}
            onRetry={fetchWeatherData}
          />
        )}

        {weatherData && !loading && !error && (
          <WeatherCard data={weatherData} />
        )}
      </main>
    </div>
  )
}

export default App
