
require("dotenv").config({
  path: require("path").join(__dirname, ".env"),
  override: true
});
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 5000;

const pool = new Pool({
        host: process.env.DB_HOST || "localhost",
        port: Number(process.env.DB_PORT || 5432),
        user: process.env.DB_USER || "postgres",
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME || "agrisphere_ai",
        connectionTimeoutMillis: 5000,
      });
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "AgriSphere AI Crop Planning API is running",
    endpoints: [
      "GET /api/crops",
      "POST /api/recommendation",
    ],
  });
});

// Test database connection
app.get("/api/test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS database_time");

    res.json({
      success: true,
      message: "Crop Planning database connected",
      databaseTime: result.rows[0].database_time,
    });
  } catch (error) {
    console.error("Database test failed:", error.message);
    res.status(500).json({
      success: false,
      error: "Database connection failed",
    });
  }
});

// Get all available crops
app.get("/api/crops", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        crop_id,
        name,
        season,
        soil_type,
        suitable_irrigation,
        description
      FROM crops
      ORDER BY crop_id
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Could not fetch crops:", error.message);

    res.status(500).json({
      error: "Could not fetch crops from database",
    });
  }
});


// Generate crop estimate using verified national yield benchmarks
app.post("/api/recommendation", async (req, res) => {
  try {
    const crop = req.body.crop || req.body.cropName;
    const soil = req.body.soil || req.body.soilType;
    const season = req.body.season;
    const irrigation = req.body.irrigation;
    const area = Number(req.body.area ?? req.body.farmArea);

    if (
      !crop ||
      !soil ||
      !season ||
      !irrigation ||
      !Number.isFinite(area) ||
      area < 1 ||
      area > 500
    ) {
      return res.status(400).json({
        error: "Enter a valid crop, soil, season, irrigation method and farm area between 1 and 500 acres.",
      });
    }

    const result = await pool.query(
      `
      SELECT
        crop_name,
        season AS benchmark_season,
        yield_kg_per_hectare,
        reference_period,
        source_name,
        source_url
      FROM crop_yield_benchmarks
      WHERE LOWER(crop_name) = LOWER($1)
        AND geography = 'India'
        AND verification_status = 'verified'
        AND season IN ($2, 'Annual')
      ORDER BY
        CASE
          WHEN LOWER(season) = LOWER($2) THEN 0
          ELSE 1
        END,
        reference_period DESC
      LIMIT 1
      `,
      [crop, season]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "No verified national yield benchmark found for this crop and season.",
        message: "A verified seasonal or annual national benchmark is required.",
      });
    }

const benchmark = result.rows[0];

const yieldPerAcre =
  Number(benchmark.yield_kg_per_hectare) / 2471.0538;

const totalYield = yieldPerAcre * area;

    const financialResult = await pool.query(
  `
  SELECT
    c.cost_per_quintal,
    c.cost_basis,
    c.reference_period AS cost_reference_period,
    c.source_name AS cost_source,
    m.price_per_quintal,
    m.mandi_name,
    m.updated_at AS market_updated_at
  FROM cultivation_costs c
  JOIN LATERAL (
    SELECT
      price_per_quintal,
      mandi_name,
      updated_at
    FROM market_prices
    WHERE LOWER(crop_name) = LOWER(c.crop_name)
    ORDER BY updated_at DESC
    LIMIT 1
  ) m ON TRUE
  WHERE LOWER(c.crop_name) = LOWER($1)
    AND LOWER(c.season) = LOWER($2)
    AND c.verification_status = 'verified'
  LIMIT 1
  `,
  [crop, season]
);

let estimatedProfit = null;
let profitBasis =
  "Unavailable: verified matching cultivation cost and market price data not found.";

let financialDetails = null;

if (financialResult.rows.length > 0) {
  const financial = financialResult.rows[0];

  const totalQuintals = totalYield * 10;

  const marketPrice = Number(financial.price_per_quintal);
  const cultivationCost = Number(financial.cost_per_quintal);

  const estimatedRevenue = totalQuintals * marketPrice;
  const estimatedCost = totalQuintals * cultivationCost;

  estimatedProfit = Number(
    (estimatedRevenue - estimatedCost).toFixed(2)
  );

  financialDetails = {
    estimatedRevenue: Number(estimatedRevenue.toFixed(2)),
    estimatedCost: Number(estimatedCost.toFixed(2)),
    marketPricePerQuintal: marketPrice,
    cultivationCostPerQuintal: cultivationCost,
    costBasis: financial.cost_basis,
    costReferencePeriod: financial.cost_reference_period,
    costSource: financial.cost_source,
    mandiName: financial.mandi_name,
    marketPriceUpdatedAt: financial.market_updated_at,
  };

  profitBasis =
    "Indicative estimated return over national A2+FL cultivation cost, using national benchmark yield and the latest stored mandi price. This is not guaranteed net profit.";
}



    res.json({
      success: true,
      crop: benchmark.crop_name,
      soilType: soil,
      season,
      farmArea: area,
      irrigation,

      expectedYield: Number(yieldPerAcre.toFixed(2)),
      totalExpectedYield: Number(totalYield.toFixed(2)),
      estimatedProfit,
      financialDetails,
      yieldKgPerHectare: Number(benchmark.yield_kg_per_hectare),
      benchmarkSeason: benchmark.benchmark_season,
      referencePeriod: benchmark.reference_period,
      sourceName: benchmark.source_name,
      sourceUrl: benchmark.source_url,

      estimateBasis:
        "Verified India-wide yield benchmark; soil type and irrigation are not used to adjust yield.",

      profitBasis,

      isAnnualFallback:
        benchmark.benchmark_season === "Annual",
    });
  } catch (error) {
    console.error("Recommendation failed:", error.message);

    res.status(500).json({
      error: "Could not generate crop recommendation",
    });
  }
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    requestedPath: req.path,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(
    `Crop Planning backend running at http://localhost:${PORT}`
  );
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL error:", error.message);
});
