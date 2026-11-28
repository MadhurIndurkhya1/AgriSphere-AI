require("dotenv").config({
  path: require("path").join(__dirname, ".env"),
  override: true
});
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const PORT = 5002;

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "agrisphere_ai",
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT || 5432),
});
app.use(cors());
app.use(express.json());

// Test Market API
app.get("/", (req, res) => {
  res.json({
    message: "AgriSphere AI Market API is running",
  });
});

// Get all market prices
app.get("/api/market", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, crop_name, price_per_quintal,
              mandi_name, category, updated_at
       FROM market_prices
       ORDER BY crop_name`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Market query failed:", error.message);
    res.status(500).json({
      error: "Failed to fetch market prices",
    });
  }
});

// Add a market price
app.post("/api/market", async (req, res) => {
  try {
    const {
      crop_name,
      price_per_quintal,
      mandi_name,
      category,
    } = req.body;

    if (
      !crop_name?.trim() ||
      price_per_quintal === undefined ||
      !mandi_name?.trim() ||
      !category?.trim() ||
      !Number.isFinite(Number(price_per_quintal)) ||
      Number(price_per_quintal) <= 0
    ) {
      return res.status(400).json({
        error: "Provide a crop name, positive price, mandi name and category",
      });
    }

    const result = await pool.query(
      `INSERT INTO market_prices
       (crop_name, price_per_quintal, mandi_name, category)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        crop_name.trim(),
        Number(price_per_quintal),
        mandi_name.trim(),
        category.trim(),
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Market insert failed:", error.message);
    res.status(500).json({
      error: "Failed to add market price",
    });
  }
});

// Update a market price
app.put("/api/market/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const {
      crop_name,
      price_per_quintal,
      mandi_name,
      category,
    } = req.body;

    if (
      !Number.isInteger(Number(id)) ||
      Number(id) <= 0 ||
      !crop_name?.trim() ||
      price_per_quintal === undefined ||
      !Number.isFinite(Number(price_per_quintal)) ||
      Number(price_per_quintal) <= 0 ||
      !mandi_name?.trim() ||
      !category?.trim()
    ) {
      return res.status(400).json({
        error: "Provide a valid ID, crop name, positive price, mandi name and category",
      });
    }

    const result = await pool.query(
      `UPDATE market_prices
       SET crop_name = $1,
           price_per_quintal = $2,
           mandi_name = $3,
           category = $4,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $5
       RETURNING *`,
      [
        crop_name.trim(),
        Number(price_per_quintal),
        mandi_name.trim(),
        category.trim(),
        Number(id),
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Market price record not found",
      });
    }

    res.json({
      message: "Market price updated successfully",
      market: result.rows[0],
    });
  } catch (error) {
    console.error("Market update failed:", error.message);
    res.status(500).json({
      error: "Failed to update market price",
    });
  }
});

// Delete a market price
app.delete("/api/market/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (
      !Number.isInteger(Number(id)) ||
      Number(id) <= 0
    ) {
      return res.status(400).json({
        error: "Invalid market record ID",
      });
    }

    const result = await pool.query(
      `DELETE FROM market_prices
       WHERE id = $1
       RETURNING id, crop_name`,
      [Number(id)]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "Market price record not found",
      });
    }

    res.json({
      message: "Market price deleted successfully",
      deletedRecord: result.rows[0],
    });
  } catch (error) {
    console.error("Market delete failed:", error.message);
    res.status(500).json({
      error: "Failed to delete market price",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Market API running at http://localhost:${PORT}`);
});
