import { useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:10000";
function App() {
  const [showYield, setShowYield] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const [soil, setSoil] = useState("");
  const [season, setSeason] = useState("");
  const [area, setArea] = useState("");
  const [irrigation, setIrrigation] = useState("");

  const [result, setResult] = useState(null);
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Weather Prediction states
  const [weatherData, setWeatherData] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  // Market Analysis states
  const [marketData, setMarketData] = useState([]);
  const [marketLoading, setMarketLoading] = useState(false);
  const [marketError, setMarketError] = useState("");
  const [marketSuccess, setMarketSuccess] = useState("");
  const [marketForm, setMarketForm] = useState({
    crop_name: "",
    price_per_quintal: "",
    mandi_name: "",
    category: "Food Grain",
  });
  const [editingMarketId, setEditingMarketId] = useState(null);
  const [marketSaving, setMarketSaving] = useState(false);

  // AI Engine states
  const [aiData, setAiData] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  // Independent AI Engine form states
  const [aiSoil, setAiSoil] = useState("Black");
  const [aiSeason, setAiSeason] = useState("Kharif");
  const [aiArea, setAiArea] = useState("2");
  const [aiIrrigation, setAiIrrigation] = useState("Rainfed");

  // Get AI recommendation and existing crop estimates
async function getRecommendation(event) {
    event.preventDefault();
      setLoading(true);
  setError("");
  setResult(null);

  try {
    // Step 1: Get AI recommendation
    const aiResponse = await axios.post(
      `${API}/api/ai/recommend`,
      {
        soilType: soil,
        season,
        farmArea: Number(area),
        irrigation,
      }
    );

    const aiResult = aiResponse.data.recommendation;
    const weather = aiResult.weather;

    // Step 2: Get verified national yield benchmark for AI-selected crop
    const cropResponse = await axios.post(
      `${API}/api/recommendation`,
      {
        crop: aiResult.crop,
        soil,
        season,
        area: Number(area),
        irrigation,
      }
    );

    const benchmarkResult = cropResponse.data;

    // Step 3: Display recommendation and national yield estimate
    setResult({
      crop: aiResult.crop,
      risk: aiResult.risk,
      message: aiResult.message,

      yieldValue:
        benchmarkResult.expectedYield + " tonnes/acre",

      totalYield:
        benchmarkResult.totalExpectedYield + " tonnes",

      benchmarkSeason: benchmarkResult.benchmarkSeason,

      referencePeriod: benchmarkResult.referencePeriod,

      sourceName: benchmarkResult.sourceName,
      sourceUrl: benchmarkResult.sourceUrl,
      isAnnualFallback: benchmarkResult.isAnnualFallback,

      estimateBasis: benchmarkResult.estimateBasis,

profit:
  benchmarkResult.estimatedProfit !== null &&
  benchmarkResult.estimatedProfit !== undefined
    ? "₹" + Number(benchmarkResult.estimatedProfit).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : "Not available — verified cost and market data required",

      weather: weather,
      weatherAdvice: aiResult.weatherAdvice,
    });



  } catch (error) {
    console.error("Recommendation request failed:", error);

    setError(
      error.response?.data?.error ||
      "Unable to get recommendation. Please check all backend servers."
    );

  } finally {
    setLoading(false);
  }
}

  // Load crops from PostgreSQL
  const loadCrops = async () => {
    setError("");

    try {
      const response = await axios.get(
        "${API}/api/crops"
      );
      setCrops(response.data);
    } catch (error) {
      console.error("Backend connection failed:", error);
      setError("Unable to load crops from the database.");
    }
  };

  // Fetch live weather
  async function loadLiveWeather() {
    setWeatherLoading(true);
    setWeatherError("");

    try {
      const response = await axios.get(
`${API}/api/weather/live?latitude=25.67&longitude=78.46&location=Datia`
      );
      setWeatherData(response.data);
    } catch (error) {
      console.error("Weather API failed:", error);
      setWeatherError(
        error.response?.data?.error ||
          "Unable to load weather. Please check Weather Backend."
      );
    } finally {
      setWeatherLoading(false);
    }
  }

  // Fetch market prices
  async function loadMarketData() {
    setMarketLoading(true);
    setMarketError("");

    try {
      const response = await axios.get(
`${API}/api/market`
      );
      setMarketData(response.data);
    } catch (error) {
      console.error("Market API failed:", error);
      setMarketError(
        error.response?.data?.error ||
          "Unable to load market prices. Please check Market Backend."
      );
    } finally {
      setMarketLoading(false);
    }
  }

  // Reset Market form
  function resetMarketForm() {
    setMarketForm({
      crop_name: "",
      price_per_quintal: "",
      mandi_name: "",
      category: "Food Grain",
    });
    setEditingMarketId(null);
  }

  // Handle Market form input
  function handleMarketInput(event) {
    const { name, value } = event.target;
    setMarketForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Add or update market price
  async function saveMarketPrice(event) {
    event.preventDefault();
    setMarketSaving(true);
    setMarketError("");
    setMarketSuccess("");

    try {
      const payload = {
        crop_name: marketForm.crop_name.trim(),
        price_per_quintal: Number(marketForm.price_per_quintal),
        mandi_name: marketForm.mandi_name.trim(),
        category: marketForm.category.trim(),
      };

      if (editingMarketId !== null) {
        await axios.put(
          `${API}/api/market/${editingMarketId}`,
          payload
        );
        setMarketSuccess("Market price updated successfully.");
      } else {
        await axios.post(
          `${API}/api/market`,
          payload
        );
        setMarketSuccess("Market price added successfully.");
      }

      resetMarketForm();
      await loadMarketData();
    } catch (error) {
      console.error("Saving market price failed:", error);
      setMarketError(
        error.response?.data?.error || "Unable to save market price."
      );
    } finally {
      setMarketSaving(false);
    }
  }

  // Edit market record
  function startMarketEdit(item) {
    setMarketForm({
      crop_name: item.crop_name || "",
      price_per_quintal: String(item.price_per_quintal ?? ""),
      mandi_name: item.mandi_name || "",
      category: item.category || "Food Grain",
    });

    setEditingMarketId(item.id);
    setMarketSuccess("");
    setMarketError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Delete market record
  async function deleteMarketPrice(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this market price record?"
    );

    if (!confirmed) return;

    setMarketError("");
    setMarketSuccess("");

    try {
      await axios.delete(
        `${API}/api/market/${id}`
      );

      setMarketSuccess("Market price deleted successfully.");

      if (editingMarketId === id) {
        resetMarketForm();
      }

      await loadMarketData();
    } catch (error) {
      console.error("Deleting market price failed:", error);
      setMarketError(
        error.response?.data?.error || "Unable to delete market price."
      );
    }
  }

  // Generate AI crop recommendation
  async function loadAIRecommendation() {
    setAiLoading(true);
    setAiError("");

    try {
      const response = await axios.post(
        `${API}/api/ai/recommend`,
        {
          soilType: aiSoil,
          season: aiSeason,
          farmArea: Number(aiArea),
          irrigation: aiIrrigation,
        }
      );

      setAiData(response.data.recommendation);
    } catch (error) {
      console.error("AI Engine failed:", error);
      setAiError(
        error.response?.data?.error ||
          "Unable to generate AI recommendation. Please check AI Engine."
      );
    } finally {
      setAiLoading(false);
    }
  }

  // Navigation helper
  function openPage(page) {
    if (page === "weather") {
      window.location.href = "http://localhost:5176/";
      return;
    }

    setActivePage(page);
    setShowYield(false);

    if (page === "market") {
      loadMarketData();
    }

    if (page === "ai") {
      loadAIRecommendation();
    }
}
  return (
    <div className="app">
      {/* Navigation Bar */}
      <header className="navbar">
        <div
          className="logo"
          onClick={() => openPage("dashboard")}
          style={{ cursor: "pointer" }}
        >
          🌱 AgriSphere <span>AI</span>
        </div>

        <nav>
          <a
            href="#dashboard"
            onClick={(e) => {
              e.preventDefault();
              openPage("dashboard");
            }}
          >
            Dashboard
          </a>

          <a
            href="#crop-planning"
            onClick={(e) => {
              e.preventDefault();
              openPage("crop");
            }}
          >
            Crop Planning
          </a>

          <a
            href="#weather"
            onClick={(e) => {
              e.preventDefault();
              openPage("weather");
            }}
          >
            Weather
          </a>

          <a
            href="#market"
            onClick={(e) => {
              e.preventDefault();
              openPage("market");
            }}
          >
            Market
          </a>

          <a
            href="#ai-engine"
            onClick={(e) => {
              e.preventDefault();
              openPage("ai");
            }}
          >
            AI Engine
          </a>

          <a
            href="#yield-prediction"
            onClick={(e) => {
              e.preventDefault();
              setShowYield(true);
              setActivePage("dashboard");
            }}
          >
            Yield Prediction
          </a>
        </nav>
      </header>

      <main>
        {/* Dashboard Home */}
        {activePage === "dashboard" && (
          <section className="dashboard-home">
            <div className="hero">
              <p className="tag">WELCOME TO AGRISPHERE AI</p>
              <h1>Smart Agriculture Ecosystem</h1>
              <p className="description">
                Manage your farm with AI-powered crop planning,
                weather insights, market information and yield prediction.
              </p>
            </div>

            <div className="dashboard-grid">
              <div
                className="dashboard-card"
                onClick={() => openPage("crop")}
              >
                <h2>🌾 Crop Planning</h2>
                <p>
                  Get AI-powered crop recommendations based on farm details.
                </p>
                <span>Explore Module →</span>
              </div>

              <div
                className="dashboard-card"
                onClick={() => openPage("weather")}
              >
                <h2>🌤️ Weather Prediction</h2>
                <p>
                  Check weather conditions and farming forecasts.
                </p>
                <span>Explore Module →</span>
              </div>

              <div
                className="dashboard-card"
                onClick={() => openPage("market")}
              >
                <h2>📈 Market Analysis</h2>
                <p>
                  Explore agricultural market information and prices.
                </p>
                <span>Explore Module →</span>
              </div>

              <div
                className="dashboard-card"
                onClick={() => openPage("ai")}
              >
                <h2>🤖 AI Engine</h2>
                <p>
                  Explore intelligent agricultural recommendations.
                </p>
                <span>Explore Module →</span>
              </div>

              <div
                className="dashboard-card"
                onClick={() => setShowYield(true)}
              >
                <h2>🚜 Yield Prediction</h2>
                <p>
                  Estimate crop production using farm information.
                </p>
                <span>Explore Module →</span>
              </div>
            </div>
          </section>
        )}

        {/* Crop Planning Page */}
        {activePage === "crop" && (
          <>
            <section className="hero">
              <p className="tag">AI-POWERED AGRICULTURE</p>
              <h1>
                Smart Crop Planning
                <br />
                for Better Farming
              </h1>
              <p className="description">
                Get crop recommendations using soil, season, farm area,
                irrigation and live weather conditions.
              </p>
            </section>

            <section className="planning-card">
              <h2>🌾 Farm Details</h2>

              <p className="card-description">
                Provide your farm information to generate a crop recommendation.
              </p>

              <form onSubmit={getRecommendation}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Soil Type</label>
                    <select
                      value={soil}
                      onChange={(e) => setSoil(e.target.value)}
                      required
                    >
                      <option value="">Select soil type</option>
                      <option value="Alluvial">Alluvial Soil</option>
                      <option value="Black">Black Soil</option>
                      <option value="Red">Red Soil</option>
                      <option value="Laterite">Laterite Soil</option>
                      <option value="Loamy">Loamy Soil</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Season</label>
                    <select
                      value={season}
                      onChange={(e) => setSeason(e.target.value)}
                      required
                    >
                      <option value="">Select season</option>
                      <option value="Kharif">Kharif</option>
                      <option value="Rabi">Rabi</option>
                      <option value="Zaid">Zaid</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Farm Area (acres)</label>
                    <input
                      type="number"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="Enter farm area"
                      min="1"
                      step="0.1"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Irrigation</label>
                    <select
                      value={irrigation}
                      onChange={(e) => setIrrigation(e.target.value)}
                      required
                    >
                      <option value="">Select irrigation type</option>
                      <option value="Rainfed">Rainfed</option>
                      <option value="Drip">Drip Irrigation</option>
                      <option value="Sprinkler">Sprinkler</option>
                      <option value="Canal">Canal Irrigation</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="recommend-button"
                  disabled={loading}
                >
                  {loading
                    ? "Generating Recommendation..."
                    : "Get AI Crop Recommendation →"}
                </button>
              </form>

              {error && (
                <p className="error-message">{error}</p>
              )}

              {result && (
                <div className="recommendation">
                  <h3>🤖 AI Crop Recommendation</h3>

                  <div className="result-grid">
                    <div className="result-box">
                      <span>Expected Yield (per acre)</span>
                      <strong>{result.yieldValue}</strong>
                      </div>

                  <div className="result-box">
                      <span>Total Expected Yield</span>
                      <strong>{result.totalYield}</strong>
                  </div>

                  <div className="result-box">
                      <span>Estimated Profit</span>
                      <strong>{result.profit}</strong>
                  </div>

                  <div className="result-box">
                      <span>Risk Level</span>
                      <strong>{result.risk}</strong>
                  </div>
                  </div>

                  <p>{result.message}</p>


    {result.estimateBasis && (
  <div className="weather-result">
    <strong>Yield Estimate Basis</strong>
    <p>{result.estimateBasis}</p>

    <p>
      Benchmark Season: {result.benchmarkSeason}
    </p>

    <p>
      Reference Period: {result.referencePeriod}
    </p>

    <p>
      Data Source: {result.sourceName}
    </p>

    <p>
      Benchmark Type:{" "}
      {result.isAnnualFallback
        ? "Annual National Benchmark (Fallback)"
        : "Seasonal National Benchmark"}
    </p>

    {result.sourceUrl && (
      <p>
        <a href={result.sourceUrl} target="_blank" rel="noopener noreferrer">
          View Government Data Source
        </a>
      </p>
    )}
  </div>
)}




                  {result.weather && (
                    <div className="weather-result">
                      <h3>🌤️ Live Weather Conditions</h3>

                      <div className="result-grid">
                        <div className="result-box">
                          <span>Temperature</span>
                          <strong>
                            {result.weather.temperature_2m} °C
                          </strong>
                        </div>

                        <div className="result-box">
                          <span>Humidity</span>
                          <strong>
                            {result.weather.relative_humidity_2m}%
                          </strong>
                        </div>

                        <div className="result-box">
                          <span>Rainfall</span>
                          <strong>
                            {result.weather.precipitation} mm
                          </strong>
                        </div>

                        <div className="result-box">
                          <span>Wind Speed</span>
                          <strong>
                            {result.weather.wind_speed_10m} km/h
                          </strong>
                        </div>
                      </div>

                      <p>
                        <strong>Weather Advice: </strong>
                        {result.weatherAdvice}
                      </p>

                      <small>
                        Weather observation: {result.weather.time}
                      </small>
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={loadCrops}
                className="recommend-button"
              >
                Test Backend Connection
              </button>

              {crops.length > 0 && (
                <div className="recommendation">
                  <h3>🌾 Crops from PostgreSQL</h3>
                  {crops.map((crop, index) => (
                    <p key={crop.id || index}>
                      {crop.name} — {crop.season} — {crop.soil}
                    </p>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* Weather Prediction Page */}
        {activePage === "weather" && (
          <section className="planning-card">
            <h2>🌤️ Weather Prediction</h2>

            <p className="card-description">
              Live weather information for Datia, Madhya Pradesh
            </p>

            {weatherLoading && <p>Loading live weather data...</p>}

            {weatherError && (
              <p className="error-message">{weatherError}</p>
            )}

            {weatherData && (
              <>
                <h3>{weatherData.location}</h3>
                <p>Weather Source: {weatherData.source}</p>

                <div className="dashboard-grid">
                  <div className="dashboard-card">
                    <h3>🌡️ Temperature</h3>
                    <h2>{weatherData.current.temperature_2m} °C</h2>
                  </div>

                  <div className="dashboard-card">
                    <h3>💧 Humidity</h3>
                    <h2>{weatherData.current.relative_humidity_2m}%</h2>
                  </div>

                  <div className="dashboard-card">
                    <h3>🌧️ Rainfall</h3>
                    <h2>{weatherData.current.precipitation} mm</h2>
                  </div>

                  <div className="dashboard-card">
                    <h3>💨 Wind Speed</h3>
                    <h2>{weatherData.current.wind_speed_10m} km/h</h2>
                  </div>
                </div>

                <h3>Weather Alerts</h3>

                {weatherData.alerts?.length > 0 ? (
                  weatherData.alerts.map((alert, index) => (
                    <div className="recommendation" key={index}>
                      <strong>
                        {alert.severity}: {alert.type}
                      </strong>
                      <p>{alert.message}</p>
                    </div>
                  ))
                ) : (
                  <p>No weather alerts currently.</p>
                )}

                <h3>7-Day Weather Forecast</h3>

                <div className="dashboard-grid">
                  {weatherData.daily.time.map((date, index) => (
                    <div className="dashboard-card" key={date}>
                      <h4>{date}</h4>
                      <p>
                        Maximum: {weatherData.daily.temperature_2m_max[index]} °C
                      </p>
                      <p>
                        Minimum: {weatherData.daily.temperature_2m_min[index]} °C
                      </p>
                      <p>
                        Rainfall: {weatherData.daily.precipitation_sum[index]} mm
                      </p>
                      <p>
                        Rain Chance: {
                          weatherData.daily.precipitation_probability_max[index]
                        }%
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            <button
              className="recommend-button"
              onClick={loadLiveWeather}
              disabled={weatherLoading}
            >
              {weatherLoading ? "Refreshing..." : "Refresh Weather"}
            </button>
          </section>
        )}

        {/* Market Analysis Page */}
        {activePage === "market" && (
          <section className="planning-card">
            <h2>📈 Market Analysis</h2>

            <p className="card-description">
              Manage agricultural market prices stored in your PostgreSQL database.
            </p>

            {marketError && (
              <p className="error-message">{marketError}</p>
            )}

            {marketSuccess && (
              <p style={{ color: "green", fontWeight: "600" }}>
                {marketSuccess}
              </p>
            )}

            <h3>
              {editingMarketId !== null
                ? "✏️ Edit Market Price"
                : "➕ Add Market Price"}
            </h3>

            <form onSubmit={saveMarketPrice}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Crop Name</label>
                  <input
                    type="text"
                    name="crop_name"
                    value={marketForm.crop_name}
                    onChange={handleMarketInput}
                    placeholder="e.g. Wheat"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Price per Quintal (₹)</label>
                  <input
                    type="number"
                    name="price_per_quintal"
                    value={marketForm.price_per_quintal}
                    onChange={handleMarketInput}
                    placeholder="Enter price"
                    min="0.01"
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Mandi Name</label>
                  <input
                    type="text"
                    name="mandi_name"
                    value={marketForm.mandi_name}
                    onChange={handleMarketInput}
                    placeholder="e.g. Indore"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Category</label>
                  <select
                    name="category"
                    value={marketForm.category}
                    onChange={handleMarketInput}
                    required
                  >
                    <option value="Food Grain">Food Grain</option>
                    <option value="Pulses">Pulses</option>
                    <option value="Oil Seeds">Oil Seeds</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Cash Crops">Cash Crops</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="recommend-button"
                disabled={marketSaving}
              >
                {marketSaving
                  ? "Saving..."
                  : editingMarketId !== null
                    ? "Update Market Price"
                    : "Add Market Price"}
              </button>

              {editingMarketId !== null && (
                <button
                  type="button"
                  className="recommend-button"
                  onClick={resetMarketForm}
                  disabled={marketSaving}
                  style={{ marginLeft: "10px" }}
                >
                  Cancel Edit
                </button>
              )}
            </form>

            <h3 style={{ marginTop: "30px" }}>
              Market Price Records
            </h3>

            {marketLoading && <p>Loading market prices...</p>}

            {!marketLoading && marketData.length > 0 && (
              <>
                <div className="dashboard-grid">
                  <div className="dashboard-card">
                    <h3>🌾 Total Records</h3>
                    <h2>{marketData.length}</h2>
                  </div>

                  <div className="dashboard-card">
                    <h3>💰 Highest Price</h3>
                    <h2>
                      ₹{Math.max(
                        ...marketData.map((item) =>
                          Number(item.price_per_quintal)
                        )
                      ).toLocaleString("en-IN")}
                    </h2>
                  </div>

                  <div className="dashboard-card">
                    <h3>📊 Average Price</h3>
                    <h2>
                      ₹{(
                        marketData.reduce(
                          (sum, item) =>
                            sum + Number(item.price_per_quintal),
                          0
                        ) / marketData.length
                      ).toFixed(2)}
                    </h2>
                  </div>
                </div>

                <div style={{ overflowX: "auto" }}>
                  <table>
                    <thead>
                      <tr>
                        <th>Crop Name</th>
                        <th>Price / Quintal</th>
                        <th>Mandi Name</th>
                        <th>Category</th>
                        <th>Last Updated</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {marketData.map((item) => (
                        <tr key={item.id}>
                          <td>{item.crop_name}</td>
                          <td>
                            ₹{Number(
                              item.price_per_quintal
                            ).toLocaleString("en-IN")}
                          </td>
                          <td>{item.mandi_name}</td>
                          <td>{item.category}</td>
                          <td>
                            {item.updated_at
                              ? new Date(
                                  item.updated_at
                                ).toLocaleDateString("en-IN")
                              : "—"}
                          </td>
                          <td>
                            <button
                              type="button"
                              onClick={() => startMarketEdit(item)}
                              style={{ margin: "3px" }}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteMarketPrice(item.id)}
                              style={{ margin: "3px" }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {!marketLoading && marketData.length === 0 && (
              <p>
                No market price records found. Add your first record using
                the form above.
              </p>
            )}

            <button
              type="button"
              className="recommend-button"
              onClick={loadMarketData}
              disabled={marketLoading}
            >
              {marketLoading ? "Refreshing..." : "Refresh Market Prices"}
            </button>
          </section>
        )}

        {/* AI Engine Page */}
        {activePage === "ai" && (
          <section className="planning-card">
            <h2>🤖 AI Engine</h2>

            <p className="card-description">
              Generate an independent crop recommendation using farm details
              and live weather information.
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                loadAIRecommendation();
              }}
            >
              <div className="form-grid">
                <div className="form-group">
                  <label>Soil Type</label>
                  <select
                    value={aiSoil}
                    onChange={(event) => setAiSoil(event.target.value)}
                    required
                  >
                    <option value="Alluvial">Alluvial Soil</option>
                    <option value="Black">Black Soil</option>
                    <option value="Red">Red Soil</option>
                    <option value="Laterite">Laterite Soil</option>
                    <option value="Loamy">Loamy Soil</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Season</label>
                  <select
                    value={aiSeason}
                    onChange={(event) => setAiSeason(event.target.value)}
                    required
                  >
                    <option value="Kharif">Kharif</option>
                    <option value="Rabi">Rabi</option>
                    <option value="Zaid">Zaid</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Farm Area (acres)</label>
                  <input
                    type="number"
                    value={aiArea}
                    onChange={(event) => setAiArea(event.target.value)}
                    min="0.1"
                    step="0.1"
                    placeholder="Enter farm area"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Irrigation</label>
                  <select
                    value={aiIrrigation}
                    onChange={(event) =>
                      setAiIrrigation(event.target.value)
                    }
                    required
                  >
                    <option value="Rainfed">Rainfed</option>
                    <option value="Drip">Drip Irrigation</option>
                    <option value="Sprinkler">Sprinkler</option>
                    <option value="Canal">Canal Irrigation</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="recommend-button"
                disabled={aiLoading || Number(aiArea) <= 0}
              >
                {aiLoading
                  ? "Generating..."
                  : "Generate AI Recommendation →"}
              </button>
            </form>

            {aiLoading && (
              <p>
                Generating AI crop recommendation using live weather...
              </p>
            )}

            {aiError && (
              <p className="error-message">{aiError}</p>
            )}

            {aiData && (
              <>
                <div className="recommendation">
                  <h3>🌱 Recommended Crop</h3>
                  <h2>{aiData.crop}</h2>
                  <p>{aiData.message}</p>
                  <h3>Risk Level: {aiData.risk}</h3>
                </div>

                <h3>Farm Details Used</h3>

                <div className="dashboard-grid">
                  <div className="dashboard-card">
                    <h3>Soil Type</h3>
                    <h2>{aiData.soilType}</h2>
                  </div>

                  <div className="dashboard-card">
                    <h3>Season</h3>
                    <h2>{aiData.season}</h2>
                  </div>

                  <div className="dashboard-card">
                    <h3>Farm Area</h3>
                    <h2>{aiData.farmArea} Acres</h2>
                  </div>

                  <div className="dashboard-card">
                    <h3>Irrigation</h3>
                    <h2>{aiData.irrigation}</h2>
                  </div>
                </div>

                <h3>🌤️ Live Weather Information</h3>

                {aiData.weather && (
                  <div className="dashboard-grid">
                    <div className="dashboard-card">
                      <h3>Temperature</h3>
                      <h2>{aiData.weather.temperature_2m} °C</h2>
                    </div>

                    <div className="dashboard-card">
                      <h3>Humidity</h3>
                      <h2>
                        {aiData.weather.relative_humidity_2m}%
                      </h2>
                    </div>

                    <div className="dashboard-card">
                      <h3>Rainfall</h3>
                      <h2>{aiData.weather.precipitation} mm</h2>
                    </div>

                    <div className="dashboard-card">
                      <h3>Wind Speed</h3>
                      <h2>{aiData.weather.wind_speed_10m} km/h</h2>
                    </div>
                  </div>
                )}

                <h3>💡 AI Weather Advice</h3>
                <div className="recommendation">
                  <p>{aiData.weatherAdvice}</p>
                </div>
              </>
            )}
          </section>
        )}
      </main>

      {/* Yield Prediction Integration */}
      {showYield && (
        <section
          id="yield-prediction"
          style={{
            width: "100%",
            padding: "30px 20px",
            background: "#f0f7f0",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <h2>🌾 Crop Yield Prediction</h2>

            <button onClick={() => setShowYield(false)}>
              Close Yield Prediction
            </button>
          </div>

          <iframe
src={import.meta.env.VITE_YIELD_APP_URL || "http://localhost:5174"}
            title="AgriSphere Yield Prediction"
            style={{
              width: "100%",
              height: "1000px",
              border: "none",
              borderRadius: "12px",
              background: "white",
            }}
          />
        </section>
      )}

      <footer>
        <p>
          © 2026 AgriSphere AI | Smart Agriculture Ecosystem
        </p>
      </footer>
    </div>
  );
}

export default App;