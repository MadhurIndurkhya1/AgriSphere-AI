
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "AgriSphere AI Engine is running"
  });
});

// AI recommendation using live weather
app.post("/api/ai/recommend", async (req, res) => {
  try {
    const {
      soilType,
      season,
      farmArea,
      irrigation
    } = req.body;

    if (!soilType || !season || !farmArea || !irrigation) {
      return res.status(400).json({
        error: "Please provide all required details"
      });
    }

    // Fetch live weather from Weather Prediction backend
    const weatherResponse = await axios.get(
"http://localhost:5001/api/weather/live?latitude=25.67&longitude=78.46&location=Datia",
      { timeout: 15000 }
    );

    const weather = weatherResponse.data.current;

    let crop = "Maize";
    let risk = "Medium";
    let weatherAdvice = "Monitor local weather conditions.";

    // Soil and season based recommendation
    if (soilType === "Black" && season === "Kharif") {
      crop = "Soybean";
      risk = "Low";
    } else if (soilType === "Alluvial" && season === "Kharif") {
      crop = "Rice";
      risk = "Medium";
    } else if (soilType === "Loamy" && season === "Rabi") {
      crop = "Wheat";
      risk = "Low";
    } else if (season === "Zaid") {
      crop = "Watermelon";
      risk = "Medium";
    }

    // Basic weather-based risk adjustment
    if (weather) {
      const temperature = Number(weather.temperature_2m);
      const humidity = Number(weather.relative_humidity_2m);
      const rainfall = Number(weather.precipitation);

      if (temperature >= 38 || humidity >= 85) {
        risk = "High";
        weatherAdvice = "High temperature or humidity detected. Monitor crop conditions carefully.";
      } else if (rainfall >= 10) {
        risk = "Medium";
        weatherAdvice = "Rainfall detected. Check drainage and avoid unnecessary irrigation.";
      } else {
        weatherAdvice = "Current weather conditions are suitable for routine crop monitoring.";
      }
    }

    res.json({
      success: true,
      recommendation: {
        crop,
        soilType,
        season,
        farmArea: Number(farmArea),
        irrigation,
        risk,
        weather: weather || null,
        weatherAdvice,
        message: `${crop} is a suggested crop for the given conditions.`
      }
    });

  } catch (error) {
    console.error("AI recommendation error:", error.message);

    res.status(503).json({
      error: "Unable to fetch live weather. Check that the Weather Prediction backend is running on port 5001."
    });
  }
});

const PORT = 5003;

app.listen(PORT, () => {
  console.log(`AI Engine running on port ${PORT}`);
});
