require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const axios = require("axios");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
        user: process.env.DB_USER || "postgres",
        host: process.env.DB_HOST || "localhost",
        database: process.env.DB_NAME || "agrisphere_ai",
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT || 5432),
      });

const VALID_SOILS = [
  "Alluvial",
  "Black",
  "Red",
  "Laterite",
  "Loamy",
];

const VALID_SEASONS = [
  "Kharif",
  "Rabi",
  "Summer",
];

const VALID_IRRIGATION = [
  "Drip",
  "Sprinkler",
  "Canal",
  "Rainfed",
];

// Home route
app.get("/", (req, res) => {
  res.send("AgriSphere AI Yield Prediction API is running");
});

// Database test
app.get("/api/test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "Yield Prediction database connected",
      time: result.rows[0].now,
    });
 } catch (error) {
  console.error("DATABASE TEST ERROR:", error.stack);
  res.status(500).json({ error: error.message });
}
});
// Get live weather from Weather Prediction backend
async function getLiveWeather() {
  try {
    const response = await axios.get(
      "http://localhost:5001/api/weather/live",
      { timeout: 10000 }
    );



    const weather = response.data;
    const current = weather.current || weather;

    const temperature = Number(
      current.temperature_2m ?? current.temperature
    );
    const humidity = Number(
      current.relative_humidity_2m ?? current.humidity
    );
    const rainfall = Number(
      current.precipitation ?? current.rainfall
    );

    if (
      !Number.isFinite(temperature) ||
      !Number.isFinite(humidity) ||
      !Number.isFinite(rainfall)
    ) {
      throw new Error("Live weather response is missing required values");
    }

    return {
      location: weather.location || "Datia",
      temperature,
      humidity,
      rainfall,
      source: weather.source || "Weather Prediction API",
      isLive: true,
    };

  } catch (error) {
    console.log("Live weather unavailable. Using fallback estimates.");

    return {
      location: "Datia",
      temperature: 25,
      humidity: 60,
      rainfall: 0,
      source: "Fallback Estimate (not live weather)",
      isLive: false,
    };
  }
}
app.post("/api/yield/predict", async (req, res) => {
  try {
    const { cropName, soilType, season, farmArea, irrigation } = req.body;
    const area = Number(farmArea);

    if (
      !cropName ||
      !VALID_SOILS.includes(soilType) ||
      !VALID_SEASONS.includes(season) ||
      !VALID_IRRIGATION.includes(irrigation) ||
      !Number.isFinite(area) ||
      area < 1 ||
      area > 500
    ) {
      return res.status(400).json({
        error: "Enter a valid crop, soil, season, irrigation method and farm area between 1 and 500 acres.",
      });
    }

    // Find a verified India-wide benchmark.
    // Prefer the requested season; use Annual only when needed.
    const benchmarkResult = await pool.query(
      `SELECT *
       FROM crop_yield_benchmarks
       WHERE LOWER(crop_name) = LOWER($1)
         AND geography = 'India'
         AND verification_status = 'verified'
         AND season IN ($2, 'Annual')
       ORDER BY CASE WHEN season = $2 THEN 0 ELSE 1 END
       LIMIT 1`,
      [cropName, season]
    );

    if (benchmarkResult.rows.length === 0) {
      return res.status(404).json({
        error: "No verified India-wide yield benchmark is available for this crop.",
      });
    }

    const benchmark = benchmarkResult.rows[0];

// Convert kg/hectare into tonnes/acre.
const exactYieldPerAcre =
  Number(benchmark.yield_kg_per_hectare) / 2471.0538;

const yieldPerAcre = Number(exactYieldPerAcre.toFixed(2));

const totalProduction = Number(
  (exactYieldPerAcre * area).toFixed(2)
);

    // Weather is shown as context, not used to alter benchmark yield.
    const weather = await getLiveWeather();

    const weatherAdvice =
      "Weather is provided as contextual information. It does not change the government benchmark calculation.";

    // Save prediction.
    const result = await pool.query(
      `INSERT INTO yield_predictions
 (crop_name, soil_type, season, farm_area, irrigation,
  yield_per_acre, total_production, benchmark_season,
  benchmark_source, reference_period, yield_kg_per_hectare)
 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
 RETURNING *`,
[
  benchmark.crop_name,
  soilType,
  season,
  area,
  irrigation,
  yieldPerAcre,
  totalProduction,
  benchmark.season,
  benchmark.source_name,
  benchmark.reference_period,
  benchmark.yield_kg_per_hectare,
]
    );

    res.json({
      message: "Yield prediction completed successfully",
      prediction: result.rows[0],
      benchmark: {
        benchmarkSeason: benchmark.season,
        yieldKgPerHectare: benchmark.yield_kg_per_hectare,
        referencePeriod: benchmark.reference_period,
        geography: benchmark.geography,
        sourceName: benchmark.source_name,
        sourceUrl: benchmark.source_url,
      },
      weather,
      weatherAdvice,
      note:
        benchmark.season === "Annual"
          ? "This estimate uses an annual India-wide benchmark, not a season-specific yield. Soil and irrigation are recorded but do not modify the benchmark."
          : "This estimate uses a verified India-wide crop-season benchmark. Soil and irrigation are recorded but do not modify the benchmark.",
    });

  } catch (error) {
    console.error("Yield prediction error:", error);

    res.status(500).json({
      error: "Failed to calculate yield prediction",
    });
  }
});

// Get previous yield predictions
app.get("/api/yield/history", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT *
       FROM yield_predictions
       ORDER BY created_at DESC
       LIMIT 50`
    );

    res.json({
      message: "Yield prediction history fetched successfully",
      count: result.rows.length,
      history: result.rows,
    });
  } catch (error) {
    console.error("History fetch error:", error);

    res.status(500).json({
      error: "Failed to fetch yield prediction history",
    });
  }
});

// Start server after defining all routes
const PORT = 5004;

app.listen(PORT, () => {
  console.log(`Yield Prediction server running on port ${PORT}`);
});
