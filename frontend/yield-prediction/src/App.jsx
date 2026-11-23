
import { useState } from "react";
import { jsPDF } from "jspdf";
import "./App.css";
const API = "http://localhost:10000";
function App() {
  const [form, setForm] = useState({
    cropName: "Soybean",
    soilType: "Black",
    season: "Kharif",
    farmArea: "",
    irrigation: "Drip",
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");
  const [showHistory, setShowHistory] = useState(false);

  // Handle form changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Fetch prediction history
  const fetchHistory = async () => {
    setHistoryLoading(true);
    setHistoryError("");

    try {
      const response = await fetch(
`${API}/api/yield/history`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not load history");
      }

      setHistory(data.history || []);
      setShowHistory(true);
    } catch (err) {
      setHistoryError(err.message);
    } finally {
      setHistoryLoading(false);
    }
  };

  // Generate PDF report
  const downloadReport = () => {
    if (!result) return;

    const doc = new jsPDF();
    const prediction = result.prediction;
    const weather = result.weather;
    const benchmark = result.benchmark;

    let y = 20;

    const addHeading = (heading) => {
      if (y > 265) {
        doc.addPage();
        y = 20;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text(heading, 20, y);
      y += 10;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
    };

    const addLine = (label, value) => {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }

      doc.text(`${label}: ${value ?? "N/A"}`, 20, y);
      y += 8;
    };

    // Report title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("AgriSphere AI", 20, y);
    y += 12;

    doc.setFontSize(14);
    doc.text("Crop Yield Prediction Report", 20, y);
    y += 15;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    // Farm details
    addHeading("FARM DETAILS");

    addLine("Prediction ID", prediction.prediction_id);
    addLine("Crop", prediction.crop_name);
    addLine("Soil Type", prediction.soil_type);
    addLine("Season", prediction.season);
    addLine("Farm Area", `${prediction.farm_area} acres`);
    addLine("Irrigation", prediction.irrigation);

    y += 5;

    // Production details
    addHeading("PRODUCTION ESTIMATE");

    addLine(
      "Yield Per Acre",
      `${prediction.yield_per_acre} tonnes`
    );

    addLine(
      "Total Production",
      `${prediction.total_production} tonnes`
    );

    y += 5;

    // Benchmark information
addHeading("BENCHMARK DETAILS");

addLine(
  "Benchmark Type",
  benchmark?.benchmarkSeason === prediction.season
    ? "Season-specific"
    : `${benchmark?.benchmarkSeason ?? "N/A"} annual fallback`
);

addLine(
  "Benchmark Yield",
  `${benchmark?.yieldKgPerHectare ?? "N/A"} kg/hectare`
);

addLine("Geography", benchmark?.geography);
addLine("Reference Period", benchmark?.referencePeriod);
addLine("Government Source", benchmark?.sourceName);

const sourceUrl = doc.splitTextToSize(
  `Source URL: ${benchmark?.sourceUrl ?? "N/A"}`,
  170
);

if (y + sourceUrl.length * 6 > 275) {
  doc.addPage();
  y = 20;
}

doc.text(sourceUrl, 20, y);
y += sourceUrl.length * 6 + 10;

// Weather information
    const advice = doc.splitTextToSize(
      result.weatherAdvice || "No weather advice available.",
      170
    );

    if (y + advice.length * 6 > 275) {
      doc.addPage();
      y = 20;
    }

    doc.text(advice, 20, y);
    y += advice.length * 6 + 10;

    // Disclaimer
    addHeading("IMPORTANT NOTE");

    const note = doc.splitTextToSize(
      result.note ||
        "This is an illustrative estimate using demo factors.",
      170
    );

    if (y + note.length * 6 > 275) {
      doc.addPage();
      y = 20;
    }

    doc.text(note, 20, y);

    doc.save(
      `AgriSphere_Yield_Report_${prediction.prediction_id}.pdf`
    );
  };

  // Submit yield prediction
  const handleSubmit = async (e) => {
    e.preventDefault();

    setResult(null);
    setError("");

if (
  !Number.isFinite(Number(form.farmArea)) ||
  Number(form.farmArea) < 1 ||
  Number(form.farmArea) > 500
) {
  setError("Farm area must be between 1 and 500 acres.");
  return;
}
    try {
      setLoading(true);

      const response = await fetch(
        `${API}/api/yield/predict`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...form,
            farmArea: Number(form.farmArea),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Prediction failed");
      }

      setResult(data);

      // Refresh history after successful prediction
      if (showHistory) {
        fetchHistory();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h1>AgriSphere AI</h1>
        <p>Smart Agriculture • Yield Prediction</p>
      </header>

      <main className="container">

        <h2>Crop Yield Prediction</h2>

        <p className="subtitle">
          Estimate your crop production using farm details and weather data.
        </p>

        {/* Prediction Form */}
        <form onSubmit={handleSubmit} className="prediction-form">

          <label>Crop Name</label>
          <select
            name="cropName"
            value={form.cropName}
            onChange={handleChange}
          >
<option>Soybean</option>
<option>Wheat</option>
<option>Rice</option>
<option>Maize</option>
<option>Chickpea</option>
<option>Cotton</option>
<option>Groundnut</option>
<option>Mustard</option>
<option>Pearl Millet</option>
<option>Pigeon Pea</option>
<option>Sorghum</option>
          </select>

          <label>Soil Type</label>
          <select
            name="soilType"
            value={form.soilType}
            onChange={handleChange}
          >
<option>Alluvial</option>
<option>Black</option>
<option>Red</option>
<option>Laterite</option>
<option>Loamy</option>
          </select>

          <label>Season</label>
          <select
            name="season"
            value={form.season}
            onChange={handleChange}
          >
            <option>Kharif</option>
            <option>Rabi</option>
            <option>Summer</option>
          </select>

          <label>Farm Area (acres)</label>
          <input
            type="number"
            name="farmArea"
            min="1"
            max="500"
            step="1"
            placeholder="Enter farm area"
            value={form.farmArea}
            onChange={handleChange}
            required
          />

          <label>Irrigation Method</label>
          <select
            name="irrigation"
            value={form.irrigation}
            onChange={handleChange}
          >
            <option>Drip</option>
            <option>Sprinkler</option>
            <option>Canal</option>
            <option>Rainfed</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Calculating..." : "Predict Crop Yield"}
          </button>

        </form>

        {/* Error */}
        {error && <p className="error">{error}</p>}

        {/* Prediction Result */}
        {result && (
          <div className="result">

            <h2>Yield Prediction Result</h2>

            <p>
              <strong>Crop:</strong>{" "}
              {result.prediction.crop_name}
            </p>

            <p>
              <strong>Soil:</strong>{" "}
              {result.prediction.soil_type}
            </p>

            <p>
              <strong>Season:</strong>{" "}
              {result.prediction.season}
            </p>

            <p>
              <strong>Irrigation:</strong>{" "}
              {result.prediction.irrigation}
            </p>

            <p>
              <strong>Farm Area:</strong>{" "}
              {result.prediction.farm_area} acres
            </p>

            <p>
              <strong>Yield per Acre:</strong>{" "}
              {result.prediction.yield_per_acre} tonnes
            </p>

            <h3>
              Total Production:{" "}
              {result.prediction.total_production} tonnes
            </h3>

            {/* Weather Information */}
            <div className="weather-info">

              <h3>Weather Information</h3>

              <p>
                <strong>Weather Source:</strong>{" "}
                {result.weather?.source}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {result.weather?.isLive
                  ? "Live Weather"
                  : "Fallback Estimate"}
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {result.weather?.location}
              </p>

              <p>
                <strong>Temperature:</strong>{" "}
                {result.weather?.temperature} °C
              </p>

              <p>
                <strong>Humidity:</strong>{" "}
                {result.weather?.humidity}%
              </p>

              <p>
                <strong>Rainfall:</strong>{" "}
                {result.weather?.rainfall} mm
              </p>

            </div>

            <p>
              <strong>Weather Advice:</strong>{" "}
              {result.weatherAdvice}
            </p>

            <p className="note">
              {result.note}
            </p>

            {/* PDF Download */}
            <button
              type="button"
              onClick={downloadReport}
            >
              Download PDF Report
            </button>

          </div>
        )}

        {/* Prediction History */}
        <section className="history-section">

          <h2>Yield Prediction History</h2>

          <p className="subtitle">
            View your previously saved crop yield predictions.
          </p>

          <button
            type="button"
            onClick={
              showHistory
                ? () => setShowHistory(false)
                : fetchHistory
            }
            disabled={historyLoading}
          >
            {historyLoading
              ? "Loading History..."
              : showHistory
              ? "Hide History"
              : "View Prediction History"}
          </button>

          {historyError && (
            <p className="error">{historyError}</p>
          )}

          {showHistory && (
            <div className="history-table-wrapper">

              {history.length === 0 ? (
                <p>No previous predictions found.</p>
              ) : (
                <table className="history-table">

                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Crop</th>
                      <th>Soil</th>
                      <th>Season</th>
                      <th>Area (acres)</th>
                      <th>Irrigation</th>
                      <th>Yield/Acre</th>
                      <th>Total Production</th>
                      <th>Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {history.map((item) => (
                      <tr key={item.prediction_id}>
                        <td>{item.prediction_id}</td>
                        <td>{item.crop_name}</td>
                        <td>{item.soil_type}</td>
                        <td>{item.season}</td>
                        <td>{item.farm_area}</td>
                        <td>{item.irrigation}</td>
                        <td>{item.yield_per_acre} tonnes</td>
                        <td>{item.total_production} tonnes</td>
                        <td>
                          {new Date(
                            item.created_at
                          ).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              )}

            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
