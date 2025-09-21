/**
 * Express.js server for the Weather API
 * Acts as a proxy between the React frontend and WeatherAPI
 * Keeps the API key secure on the server side
 */

// fais ctrl z pour code avant an
const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Weather route
app.get('/api/weather', async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({
        error: 'City parameter is required. Example: /api/weather?city=Port-au-Prince'
      });
    }

    if (!process.env.WEATHER_API_KEY) {
      return res.status(500).json({
        error: 'Weather API key not configured. Please check your .env file.'
      });
    }

    console.log(`🌤️  Fetching weather & forecast data for: ${city}`);

    // Call WeatherAPI forecast endpoint
    const weatherApiUrl = `http://api.weatherapi.com/v1/forecast.json`;
    const response = await axios.get(weatherApiUrl, {
      params: {
        key: process.env.WEATHER_API_KEY,
        q: city,
        days: 1,
        aqi: 'no',
        alerts: 'no'
      },
      timeout: 5000
    });

    const weatherData = response.data;

    // Format data for frontend
    const formattedData = {
      location: {
        name: weatherData.location.name,
        region: weatherData.location.region,
        country: weatherData.location.country,
        localtime: weatherData.location.localtime
      },
      current: {
        temp_c: weatherData.current.temp_c,
        condition: {
          text: weatherData.current.condition.text,
          icon: weatherData.current.condition.icon
        },
        feelslike_c: weatherData.current.feelslike_c,
        humidity: weatherData.current.humidity,
        pressure_in: weatherData.current.pressure_in,
        pressure_mb: weatherData.current.pressure_mb,
        vis_km: weatherData.current.vis_km,
        wind_mph: weatherData.current.wind_mph,
        wind_kph: weatherData.current.wind_kph,
        wind_dir: weatherData.current.wind_dir,
        uv: weatherData.current.uv,
        last_updated: weatherData.current.last_updated,
        dewpoint_c: weatherData.current.dewpoint_c || null
      },
      forecast: weatherData.forecast // Include forecast for frontend (Day/Night temp, sunrise/sunset, moon phase)
    };

    console.log(`✅ Weather & forecast data retrieved successfully for ${city}`);
    res.json(formattedData);

  } catch (error) {
    console.error('❌ Error fetching weather data:', error);

    if (error.response) {
      const status = error.response.status;
      const message = error.response.data?.error?.message || 'Unknown API error';

      if (status === 400) {
        return res.status(400).json({ error: 'Invalid city name. Please check the spelling and try again.' });
      } else if (status === 401) {
        return res.status(500).json({ error: 'Invalid API key. Please check your WeatherAPI key.' });
      } else if (status === 403) {
        return res.status(500).json({ error: 'API access forbidden. Please check your API key permissions.' });
      } else {
        return res.status(500).json({ error: `Weather API error: ${message}` });
      }
    } else if (error.code === 'ECONNABORTED') {
      return res.status(500).json({ error: 'Weather API request timed out. Please try again later.' });
    } else if (error.request) {
      return res.status(500).json({ error: 'Unable to connect to the Weather API service. Check your network.' });
    } else {
      return res.status(500).json({ error: 'Internal server error occurred while fetching weather data.' });
    }
  }
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Weather API server is running!',
    timestamp: new Date().toISOString()
  });
});

// 404 route
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found. Available routes: /api/weather, /api/health'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Weather API server running on http://localhost:${PORT}`);
  console.log(`📡 Endpoints:`);
  console.log(`   - GET /api/weather?city=Port-au-Prince`);
  console.log(`   - GET /api/health`);
  console.log(`🔑 Make sure to set WEATHER_API_KEY and FRONTEND_URL in your .env file`);
});
