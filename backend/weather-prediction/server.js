
require("dotenv").config({
  path: require("path").join(__dirname, ".env"),
  override: true
});


const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 5001;

// Local PostgreSQL connection.
const pool = new Pool({
        user: process.env.DB_USER || "postgres",
        host: process.env.DB_HOST || "localhost",
        database: process.env.DB_NAME || "agrisphere_ai",
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT || 5432),
      });

app.use(cors());
app.use(express.json());

// --------------------------------------------------
// WEATHER DESCRIPTION
// --------------------------------------------------

function getWeatherDescription(code) {
  const descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Freezing drizzle",
    57: "Heavy freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snowfall",
    73: "Moderate snowfall",
    75: "Heavy snowfall",
    77: "Snow grains",
    80: "Rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Severe thunderstorm with hail",
  };

  return descriptions[code] || "Unknown weather condition";
}

// --------------------------------------------------
// FARMING WEATHER ALERTS
// --------------------------------------------------

function generateAlerts(current, daily) {
  const alerts = [];

  const temperature = current.temperature_2m;
  const humidity = current.relative_humidity_2m;
  const weatherCode = current.weather_code;

  if ([95, 96, 99].includes(weatherCode)) {
    alerts.push({
      type: "Thunderstorm",
      severity: "High",
      message:
        "Thunderstorm conditions detected. Protect livestock and equipment.",
    });
  }

  if (temperature >= 40) {
    alerts.push({
      type: "High Temperature",
      severity: "High",
      message:
        "Very high temperature detected. Check crop moisture and irrigation.",
    });
  } else if (temperature >= 35) {
    alerts.push({
      type: "High Temperature",
      severity: "Medium",
      message:
        "High temperature detected. Monitor crops for heat stress.",
    });
  }

  const heavyRainIndex = daily.precipitation_sum.findIndex(
    (rain) => rain >= 50
  );

  if (heavyRainIndex !== -1) {
    alerts.push({
      type: "Heavy Rain Forecast",
      severity: "High",
      date: daily.time[heavyRainIndex],
      message:
        "Heavy rainfall forecast. Check drainage and protect stored crops.",
    });
  }

  const rainIndex = daily.precipitation_probability_max.findIndex(
    (probability) => probability >= 70
  );

  if (rainIndex !== -1) {
    alerts.push({
      type: "Rain Probability",
      severity: "Medium",
      date: daily.time[rainIndex],
      message:
        "High chance of rain. Consider delaying spraying or field work.",
    });
  }

  if (humidity >= 85) {
    alerts.push({
      type: "High Humidity",
      severity: "Low",
      message:
        "High humidity detected. Monitor crops for fungal diseases.",
    });
  }

  return alerts;
}

// --------------------------------------------------
// HEALTH CHECK
// --------------------------------------------------

app.get("/", (req, res) => {
  res.json({
    message: "AgriSphere India Weather API is running",
    coverage: "Indian cities and villages",
  });
});

// --------------------------------------------------
// DATABASE TEST
// --------------------------------------------------

app.get("/api/test", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT NOW() AS database_time"
    );

    res.json({
      success: true,
      message: "Weather database connected",
      databaseTime: result.rows[0].database_time,
    });
  } catch (error) {
    console.error("Database test failed:", error.message);

    res.status(500).json({
      success: false,
      error: "Could not connect to weather database",
    });
  }
});

// --------------------------------------------------
// SEARCH INDIAN CITIES AND VILLAGES
// GET /api/locations/search?q=Datia
// --------------------------------------------------

app.get("/api/locations/search", async (req, res) => {
  try {
    const query = String(req.query.q || "").trim();

    if (query.length < 2) {
      return res.status(400).json({
        error: "Enter at least two characters to search.",
      });
    }

    const params = new URLSearchParams({
      name: query,
      count: "15",
      language: "en",
      countryCode: "IN",
      format: "json",
    });

    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?${params}`
    );

    if (!response.ok) {
      throw new Error("Location search provider failed.");
    }

    const data = await response.json();

    const locations = (data.results || []).map((place) => ({
      id: place.id,
      name: place.name,
      district: place.admin2 || "",
      state: place.admin1 || "",
      country: place.country || "India",
      latitude: place.latitude,
      longitude: place.longitude,
      timezone: place.timezone || "Asia/Kolkata",
      population: place.population || null,
      featureCode: place.feature_code || null,
    }));

    res.json({
      success: true,
      count: locations.length,
      locations,
    });
  } catch (error) {
    console.error("Location search failed:", error.message);

    res.status(500).json({
      error: "Could not search Indian locations.",
    });
  }
});

// --------------------------------------------------
// GET ALL SAVED WEATHER RECORDS
// --------------------------------------------------

app.get("/api/weather", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT weather_id, location, weather_date,
              temperature, rainfall, humidity,
              forecast, alert
       FROM weather
       ORDER BY weather_date DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Could not fetch weather:", error.message);

    res.status(500).json({
      error: "Could not fetch weather records.",
    });
  }
});

// --------------------------------------------------
// SAVE WEATHER RECORD
// --------------------------------------------------

app.post("/api/weather", async (req, res) => {
  try {
    const {
      location,
      weather_date,
      temperature,
      rainfall,
      humidity,
      forecast,
      alert = null,
    } = req.body;

    if (
      !location ||
      !weather_date ||
      temperature === undefined ||
      rainfall === undefined ||
      humidity === undefined ||
      forecast === undefined
    ) {
      return res.status(400).json({
        error: "All required weather fields must be supplied.",
      });
    }

    const result = await pool.query(
      `INSERT INTO weather
       (location, weather_date, temperature,
        rainfall, humidity, forecast, alert)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (location, weather_date)
       DO UPDATE SET
         temperature = EXCLUDED.temperature,
         rainfall = EXCLUDED.rainfall,
         humidity = EXCLUDED.humidity,
         forecast = EXCLUDED.forecast,
         alert = EXCLUDED.alert
       RETURNING *`,
      [
        location,
        weather_date,
        temperature,
        rainfall,
        humidity,
        forecast,
        alert,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Weather record saved.",
      weather: result.rows[0],
    });
  } catch (error) {
    console.error("Weather save failed:", error.message);

    res.status(500).json({
      error: "Could not save weather record.",
    });
  }
});

// --------------------------------------------------
// LIVE WEATHER FOR ANY SELECTED INDIAN LOCATION
//
// Example:
// /api/weather/live?latitude=25.67&longitude=78.46&location=Datia
// --------------------------------------------------

app.get("/api/weather/live", async (req, res) => {
  try {
    const latitude = Number(req.query.latitude);
    const longitude = Number(req.query.longitude);
    const location = String(req.query.location || "").trim();

    if (
      !location ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      return res.status(400).json({
        error: "Select a location using the location search first.",
        example:
          "/api/weather/live?latitude=25.67&longitude=78.46&location=Datia",
      });
    }

    // Approximate mainland and island territory bounds.
    // Geocoding search itself is restricted to India.
    if (
      latitude < 5 ||
      latitude > 38.6 ||
      longitude < 68 ||
      longitude > 98
    ) {
      return res.status(400).json({
        error: "Please select a location within India.",
      });
    }

    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      current:
        "temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m",
      daily:
        "temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,weather_code",
      timezone: "auto",
      forecast_days: "7",
    });

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?${params}`
    );

    if (!response.ok) {
      throw new Error("Weather provider request failed.");
    }

    const data = await response.json();

    if (!data.current || !data.daily) {
      throw new Error("Incomplete weather data received.");
    }

    const current = data.current;
    const daily = data.daily;

    const alerts = generateAlerts(current, daily);

    const forecast = getWeatherDescription(
      current.weather_code
    );

    const weatherDate = daily.time[0];

    // Save current conditions locally.
    let savedWeather = null;
    let savedToDatabase = false;
    let databaseWarning = null;

    try {
      const savedResult = await pool.query(
        `INSERT INTO weather
         (location, weather_date, temperature,
          rainfall, humidity, forecast, alert)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (location, weather_date)
         DO UPDATE SET
           temperature = EXCLUDED.temperature,
           rainfall = EXCLUDED.rainfall,
           humidity = EXCLUDED.humidity,
           forecast = EXCLUDED.forecast,
           alert = EXCLUDED.alert
         RETURNING *`,
        [
          location,
          weatherDate,
          current.temperature_2m,
          current.precipitation,
          current.relative_humidity_2m,
          forecast,
          alerts.length
            ? alerts.map((item) => item.message).join(" ")
            : null,
        ]
      );

      savedWeather = savedResult.rows[0];
      savedToDatabase = true;
    } catch (dbError) {
      console.error("Weather database save failed:", dbError.message);
      databaseWarning = "Weather fetched, but database saving failed.";
    }

    res.json({
      success: true,
      location,
      coordinates: {
        latitude,
        longitude,
      },
      timezone: data.timezone,
      source: "Open-Meteo",
      current,
      daily,
      description: forecast,
      alerts,
      savedToDatabase,
      savedWeather,
      databaseWarning,
    });
  } catch (error) {
    console.error("Live weather failed:", error.message);

    res.status(500).json({
      error: "Could not fetch live weather.",
      details: error.message,
    });
  }
});

// --------------------------------------------------
// START SERVER
// --------------------------------------------------

app.listen(PORT, () => {
  console.log(
    `India Weather API running at http://localhost:${PORT}`
  );
});
