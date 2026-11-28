
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

// Use the local API gateway.
const API = "http://localhost:10000";

function getWeatherDescription(code) {
  const descriptions = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing Rime Fog",
    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",
    61: "Slight Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    71: "Slight Snow",
    73: "Moderate Snow",
    75: "Heavy Snow",
    80: "Rain Showers",
    81: "Moderate Rain Showers",
    82: "Violent Rain Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Thunderstorm with Heavy Hail",
  };

  return descriptions[code] ?? "Unknown Weather";
}

function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if ([1, 2].includes(code)) return "🌤️";
  if (code === 3) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55, 56, 57].includes(code)) return "🌦️";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "🌧️";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";
  return "🌡️";
}

function formatDate(value) {
  if (!value) return "N/A";

  const parts = String(value).split("T")[0].split("-");

  if (parts.length !== 3) return String(value);

  const date = new Date(
    Number(parts[0]),
    Number(parts[1]) - 1,
    Number(parts[2])
  );

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getSeverityIcon(severity) {
  switch (String(severity ?? "").toLowerCase()) {
    case "high":
      return "🔴";
    case "medium":
      return "🟠";
    case "low":
      return "🟢";
    default:
      return "ℹ️";
  }
}

function App() {
  const [weather, setWeather] = useState([]);
  const [live, setLive] = useState(null);

  const [searchText, setSearchText] = useState("");
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const [searching, setSearching] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [searchError, setSearchError] = useState("");
  const [liveError, setLiveError] = useState("");
  const [savedError, setSavedError] = useState("");

  // Load saved weather records from PostgreSQL.
  async function loadWeather() {
    try {
      const response = await axios.get(`${API}/api/weather`);
      const records = response.data;

      setWeather(Array.isArray(records) ? records : []);
      setSavedError("");
    } catch (error) {
      console.error("Saved weather error:", error);
      setSavedError(
        "Could not load saved records. Check the database connection and backend."
      );
    }
  }

  // Search for Indian cities, towns and villages.
  useEffect(() => {
    const query = searchText.trim();

    if (query.length < 2) {
      setLocations([]);
      setSearchError("");
      setSearching(false);
      return;
    }

    let cancelled = false;

    const timer = setTimeout(async () => {
      setSearching(true);
      setSearchError("");

      try {
        const response = await axios.get(
          `${API}/api/locations/search`,
          { params: { q: query } }
        );

        if (cancelled) return;

        const data = response.data;
        const results = Array.isArray(data)
          ? data
          : data.results ?? data.locations ?? [];

        setLocations(results);
      } catch (error) {
        if (cancelled) return;

        console.error("Location search error:", error);
        setLocations([]);
        setSearchError(
          "Location search failed. Check that the weather backend is running."
        );
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 450);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchText]);

  // Fetch live weather for the selected location.
  async function loadLiveWeather(location) {
    if (!location) return;

    setLoading(true);
    setLiveError("");
    setLive(null);

    try {
      const response = await axios.get(`${API}/api/weather/live`, {
        params: {
          latitude: location.latitude,
          longitude: location.longitude,
          location: location.displayName,
        },
      });

      setLive(response.data);
    } catch (error) {
      console.error("Live weather error:", error);

      setLiveError(
        error.response?.data?.message ||
          "Could not load live weather. Check the backend and internet connection."
      );
    } finally {
      setLoading(false);
    }
  }

  // Convert a geocoding result into a consistent location object.
  function selectLocation(item) {
    const name = item.name ?? item.city ?? item.location ?? "Selected Location";
    const district = item.district ?? item.admin2 ?? "";
    const state = item.state ?? item.admin1 ?? "";

    const displayName = [name, district, state]
      .filter((part, index, array) => part && array.indexOf(part) === index)
      .join(", ");

    const latitude = Number(item.latitude ?? item.lat);
    const longitude = Number(item.longitude ?? item.lon ?? item.lng);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      setSearchError("This search result does not contain valid coordinates.");
      return;
    }

    const selected = {
      ...item,
      name,
      district,
      state,
      latitude,
      longitude,
      displayName,
    };

    setSelectedLocation(selected);
    setSearchText(displayName);
    setLocations([]);
    setSearchError("");

    loadLiveWeather(selected);
  }

  async function refreshAll() {
    setRefreshing(true);

    try {
      await Promise.all([
        loadWeather(),
        selectedLocation ? loadLiveWeather(selectedLocation) : Promise.resolve(),
      ]);
    } finally {
      setRefreshing(false);
    }
  }

  // Load previously saved database records when the page opens.
  useEffect(() => {
    loadWeather();
  }, []);

  const current = live?.current;
  const daily = live?.daily;
  const alerts = Array.isArray(live?.alerts) ? live.alerts : [];

  const currentTemperature =
    current?.temperature_2m ?? current?.temperature;

  const currentHumidity =
    current?.relative_humidity_2m ?? current?.humidity;

  const currentRainfall =
    current?.precipitation ?? current?.rainfall;

  const currentWind =
    current?.wind_speed_10m ?? current?.wind_speed;

  const currentWeatherCode =
    current?.weather_code ?? current?.weathercode;

  return (
    <div className="app">
      <header className="header">
        <h1>🌱 AgriSphere AI</h1>
        <p>Weather Monitoring and Farming Advisory System</p>
        <p>🇮🇳 Weather Search Across India</p>

        <nav className="main-nav">
          <a href="http://localhost:5173/">🌾 Crop Planning</a>
          <a href="http://localhost:5174/" className="active">
            🌦️ Weather Dashboard
          </a>
          <a href="#farming-alerts">🚨 Farming Alerts</a>
        </nav>
      </header>

      <main className="container">
        <div className="page-heading">
          <div>
            <h2>India Weather Dashboard</h2>
            <p>
              Search for a city, town or village in India to view its live
              weather and seven-day forecast.
            </p>
          </div>

          <button
            className="refresh-button"
            onClick={refreshAll}
            disabled={refreshing || loading}
          >
            {refreshing ? "Refreshing..." : "🔄 Refresh Weather"}
          </button>
        </div>

        {/* LOCATION SEARCH */}
        <section className="records location-section">
          <h2>📍 Search Your Location</h2>

          <p>
            Enter an Indian city, district or village name and select a
            matching result.
          </p>

          <div className="location-search">
            <input
              type="search"
              value={searchText}
              onChange={(event) => {
                setSearchText(event.target.value);
                setSelectedLocation(null);
                setLive(null);
              }}
              placeholder="Example: Datia, Bhopal, Indore, Khilchipur..."
              aria-label="Search Indian city or village"
            />
          </div>

          {searching && (
            <p className="weather-note">Searching Indian locations...</p>
          )}

          {searchError && (
            <p className="error-message">{searchError}</p>
          )}

          {locations.length > 0 && (
            <div className="location-results">
              {locations.map((item, index) => {
                const name = item.name ?? item.city ?? "Unknown Location";
                const district = item.district ?? item.admin2 ?? "";
                const state = item.state ?? item.admin1 ?? "";

                return (
                  <button
                    className="location-result"
                    key={item.id ?? `${name}-${index}`}
                    onClick={() => selectLocation(item)}
                  >
                    <span className="location-pin">📍</span>
                    <span className="location-result-text">
                      <strong>{name}</strong>
                      <small>
                        {[district, state].filter(Boolean).join(", ") ||
                          "India"}
                      </small>
                    </span>
                    <span className="location-select">Select</span>
                  </button>
                );
              })}
            </div>
          )}

          {selectedLocation && (
            <p className="selected-location">
              <span>Selected location:</span>{" "}
              <strong>{selectedLocation.displayName}</strong>
            </p>
          )}

          {!searching &&
            searchText.trim().length >= 2 &&
            locations.length === 0 &&
            !searchError &&
            !selectedLocation && (
              <p className="weather-note">
                No matching locations found. Try another spelling.
              </p>
            )}
        </section>

        {/* CURRENT WEATHER */}
        <section className="records">
          <h2>🌤️ Current Weather</h2>

          {loading && (
            <p className="weather-note">
              Loading weather for the selected location...
            </p>
          )}

          {liveError && <p className="error-message">{liveError}</p>}

          {current && (
            <>
              <div className="weather-summary">
                <div className="weather-card">
                  <span className="weather-icon">
                    {getWeatherIcon(currentWeatherCode)}
                  </span>
                  <h3>Temperature</h3>
                  <strong>
                    {currentTemperature ?? "N/A"}
                    {currentTemperature != null ? " °C" : ""}
                  </strong>
                  <p>{getWeatherDescription(currentWeatherCode)}</p>
                </div>

                <div className="weather-card">
                  <span className="weather-icon">💧</span>
                  <h3>Humidity</h3>
                  <strong>
                    {currentHumidity ?? "N/A"}
                    {currentHumidity != null ? "%" : ""}
                  </strong>
                  <p>Moisture in the air</p>
                </div>

                <div className="weather-card">
                  <span className="weather-icon">🌧️</span>
                  <h3>Current Rainfall</h3>
                  <strong>
                    {currentRainfall ?? "N/A"}
                    {currentRainfall != null ? " mm" : ""}
                  </strong>
                  <p>Current precipitation</p>
                </div>

                <div className="weather-card">
                  <span className="weather-icon">💨</span>
                  <h3>Wind Speed</h3>
                  <strong>
                    {currentWind ?? "N/A"}
                    {currentWind != null ? " km/h" : ""}
                  </strong>
                  <p>Current wind conditions</p>
                </div>
              </div>

              <p className="weather-note">
                Location: {live.location ?? selectedLocation?.displayName}
                {" | "}Source: {live.source ?? "Open-Meteo"}
              </p>

              {live.timezone && (
                <p className="weather-note">
                  Timezone: {live.timezone}
                </p>
              )}

              {current.time && (
                <p className="weather-note">
                  Last weather observation: {current.time}
                </p>
              )}

              {live.databaseWarning && (
                <p className="error-message">
                  Weather was fetched, but could not be saved to the database:{" "}
                  {live.databaseWarning}
                </p>
              )}
            </>
          )}

          {!selectedLocation && !loading && (
            <p className="weather-note">
              Search and select a location above to view its current weather.
            </p>
          )}
        </section>

        {/* FARMING ALERTS */}
        {live && (
          <section className="records" id="farming-alerts">
            <h2>🚨 Farming Weather Alerts</h2>
            <p>
              Weather warnings based on current conditions and the forecast.
            </p>

            {alerts.length === 0 ? (
              <p className="weather-note">
                No active farming alerts were returned by the weather API.
              </p>
            ) : (
              <div className="weather-summary">
                {alerts.map((alert, index) => (
                  <div
                    className="weather-card"
                    key={`${alert.type ?? "alert"}-${alert.date ?? index}`}
                  >
                    <span className="weather-icon">
                      {getSeverityIcon(alert.severity)}
                    </span>

                    <h3>{alert.type ?? "Weather Alert"}</h3>

                    <strong>
                      {alert.severity ?? "Information"} Severity
                    </strong>

                    {alert.date && (
                      <p>Date: {formatDate(alert.date)}</p>
                    )}

                    <p>
                      {alert.message ??
                        alert.description ??
                        "Please monitor local weather conditions."}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* SEVEN-DAY FORECAST */}
        {daily && (
          <section className="records">
            <h2>📅 7-Day Weather Forecast</h2>

            {Array.isArray(daily.time) && daily.time.length > 0 ? (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Weather</th>
                      <th>Max Temp (°C)</th>
                      <th>Min Temp (°C)</th>
                      <th>Rainfall (mm)</th>
                      <th>Rain Probability (%)</th>
                    </tr>
                  </thead>

                  <tbody>
                    {daily.time.map((date, index) => {
                      const code = daily.weather_code?.[index];

                      return (
                        <tr key={date}>
                          <td>{formatDate(date)}</td>
                          <td>
                            {getWeatherIcon(code)}{" "}
                            {getWeatherDescription(code)}
                          </td>
                          <td>
                            {daily.temperature_2m_max?.[index] ?? "N/A"}
                          </td>
                          <td>
                            {daily.temperature_2m_min?.[index] ?? "N/A"}
                          </td>
                          <td>
                            {daily.precipitation_sum?.[index] ?? "N/A"}
                          </td>
                          <td>
                            {daily.precipitation_probability_max?.[index] ??
                              "N/A"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="weather-note">
                Forecast data is not available.
              </p>
            )}
          </section>
        )}

        {/* SAVED DATABASE RECORDS */}
        <section className="records">
          <h2>🗄️ Saved Weather Records (PostgreSQL)</h2>

          {savedError && (
            <p className="error-message">{savedError}</p>
          )}

          {!savedError && weather.length === 0 && (
            <p className="weather-note">
              No saved weather records were found in the database.
            </p>
          )}

          {weather.length > 0 && (
            <>
              <div className="weather-summary">
                {weather.slice(0, 4).map((record, index) => (
                  <div
                    className="weather-card"
                    key={record.weather_id ?? index}
                  >
                    <span className="weather-icon">
                      {getWeatherIcon(
                        record.weather_code ?? record.weathercode
                      )}
                    </span>

                    <h3>{record.location ?? "Unknown Location"}</h3>

                    <strong>
                      {record.temperature ?? "N/A"}
                      {record.temperature != null ? " °C" : ""}
                    </strong>

                    <p>Date: {formatDate(record.weather_date)}</p>
                    <p>Forecast: {record.forecast ?? "N/A"}</p>
                    <p>Rainfall: {record.rainfall ?? "N/A"} mm</p>
                    <p>Humidity: {record.humidity ?? "N/A"}%</p>
                    {record.alert && <p>Alert: {record.alert}</p>}
                  </div>
                ))}
              </div>

              <h3>All Saved Records</h3>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Location</th>
                      <th>Date</th>
                      <th>Temperature (°C)</th>
                      <th>Rainfall (mm)</th>
                      <th>Humidity (%)</th>
                      <th>Forecast</th>
                      <th>Alert</th>
                    </tr>
                  </thead>

                  <tbody>
                    {weather.map((record, index) => (
                      <tr key={record.weather_id ?? index}>
                        <td>{record.weather_id ?? "N/A"}</td>
                        <td>{record.location ?? "N/A"}</td>
                        <td>{formatDate(record.weather_date)}</td>
                        <td>{record.temperature ?? "N/A"}</td>
                        <td>{record.rainfall ?? "N/A"}</td>
                        <td>{record.humidity ?? "N/A"}</td>
                        <td>{record.forecast ?? "N/A"}</td>
                        <td>{record.alert ?? "None"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 AgriSphere AI | Smart Farming Weather Dashboard</p>
      </footer>
    </div>
  );
}

export default App;
