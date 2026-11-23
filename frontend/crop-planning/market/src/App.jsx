
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:10000/api/market";

const emptyForm = {
  crop_name: "",
  price_per_quintal: "",
  mandi_name: "",
  category: "Cereals",
};

function App() {
  const [marketData, setMarketData] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const fetchMarketData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch market prices.");
      }

      const data = await response.json();

      setMarketData(
        data.map((item) => ({
          id: item.id,
          crop: item.crop_name,
          price: Number(item.price_per_quintal),
          unit: "quintal",
          market: item.mandi_name,
          category: item.category,
          date: item.updated_at
            ? new Date(item.updated_at).toLocaleDateString("en-IN")
            : "Not available",
        }))
      );
    } catch (err) {
      console.error("Market API error:", err);
      setError(
        "Unable to load market prices. Check that the Market API and database are running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMarketData();
  }, []);

  const filteredCrops = useMemo(() => {
    let data = marketData.filter((item) => {
      const matchesSearch =
        item.crop.toLowerCase().includes(search.toLowerCase()) ||
        item.market.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || item.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sortOrder === "low") {
      data = [...data].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high") {
      data = [...data].sort((a, b) => b.price - a.price);
    }

    return data;
  }, [marketData, search, category, sortOrder]);

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setNotice("");
    setError("");
    setFormOpen(true);
  };

  const openEditForm = (item) => {
    setEditingId(item.id);
    setForm({
      crop_name: item.crop,
      price_per_quintal: String(item.price),
      mandi_name: item.market,
      category: item.category,
    });
    setNotice("");
    setError("");
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setNotice("");
    setError("");

    try {
      const payload = {
        crop_name: form.crop_name.trim(),
        price_per_quintal: Number(form.price_per_quintal),
        mandi_name: form.mandi_name.trim(),
        category: form.category,
      };

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to save market price.");
      }

      setNotice(
        editingId
          ? "Market price updated successfully."
          : "Market price added successfully."
      );

      closeForm();
      await fetchMarketData();
    } catch (err) {
      setError(err.message || "Something went wrong while saving.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="market-app">
      <header className="market-navbar">
        <a className="market-logo" href="http://localhost:5173/">
          🌱 AgriSphere <span>AI</span>
        </a>

        <nav>
          <a href="http://localhost:5173/">Dashboard / Crop Planning</a>
          <a href="http://localhost:5174/">Weather</a>
          <a className="active" href="/">Market</a>
        </nav>
      </header>

      <main>
        <section className="market-hero">
          <span className="market-tag">SMART AGRICULTURE ECOSYSTEM</span>
          <h1>Crop Market Prices</h1>
          <p>
            Explore crop prices stored in the AgriSphere AI market database
            and compare sample mandi rates.
          </p>

          <div className="demo-notice">
            ⚠️ Demonstration prices only — these are not live or verified
            mandi rates.
          </div>
        </section>

        <section className="market-content">
          <div className="market-heading">
            <div>
              <h2>🌾 Market Overview</h2>
              <p>Search crops and compare example prices per quintal.</p>
            </div>

            <button
              type="button"
              className="market-action-button"
              onClick={openAddForm}
            >
              + Add Market Price
            </button>
          </div>

          {notice && (
            <div className="market-success" role="status">
              {notice}
            </div>
          )}

          {formOpen && (
            <section className="market-form-panel">
              <div className="market-form-heading">
                <h2>{editingId ? "Edit Market Price" : "Add Market Price"}</h2>
                <button
                  type="button"
                  className="market-cancel-button"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancel
                </button>
              </div>

              <form className="market-price-form" onSubmit={handleSubmit}>
                <div className="market-form-field">
                  <label htmlFor="form-crop">Crop name</label>
                  <input
                    id="form-crop"
                    type="text"
                    placeholder="e.g. Soybean"
                    value={form.crop_name}
                    onChange={(e) =>
                      setForm({ ...form, crop_name: e.target.value })
                    }
                    required
                    maxLength={100}
                  />
                </div>

                <div className="market-form-field">
                  <label htmlFor="form-price">Price per quintal (₹)</label>
                  <input
                    id="form-price"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="e.g. 4850"
                    value={form.price_per_quintal}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        price_per_quintal: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="market-form-field">
                  <label htmlFor="form-mandi">Mandi name</label>
                  <input
                    id="form-mandi"
                    type="text"
                    placeholder="e.g. Indore Mandi"
                    value={form.mandi_name}
                    onChange={(e) =>
                      setForm({ ...form, mandi_name: e.target.value })
                    }
                    required
                    maxLength={150}
                  />
                </div>

                <div className="market-form-field">
                  <label htmlFor="form-category">Category</label>
                  <select
                    id="form-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    required
                  >
                    <option value="Cereals">Cereals</option>
                    <option value="Oilseeds">Oilseeds</option>
                    <option value="Pulses">Pulses</option>
                    <option value="Cash Crops">Cash Crops</option>
                  </select>
                </div>

                <div className="market-form-actions">
                  <button
                    type="submit"
                    className="market-action-button"
                    disabled={saving}
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                        ? "Update Price"
                        : "Save Price"}
                  </button>

                  <button
                    type="button"
                    className="market-cancel-button"
                    onClick={closeForm}
                    disabled={saving}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </section>
          )}

          {error && (
            <div className="market-error" role="alert">
              {error}
            </div>
          )}

          <div className="market-filters">
            <div className="search-box">
              <label htmlFor="crop-search">Search crop or mandi</label>
              <input
                id="crop-search"
                type="search"
                placeholder="Try Soybean or Indore..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-box">
              <label htmlFor="crop-category">Crop category</label>
              <select
                id="crop-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>All</option>
                <option>Cereals</option>
                <option>Oilseeds</option>
                <option>Pulses</option>
                <option>Cash Crops</option>
              </select>
            </div>

            <div className="filter-box">
              <label htmlFor="price-sort">Sort prices</label>
              <select
                id="price-sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="default">Default order</option>
                <option value="low">Lowest first</option>
                <option value="high">Highest first</option>
              </select>
            </div>
          </div>

          {loading && (
            <div className="empty-state">
              <h3>Loading market prices...</h3>
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="market-grid">
                {filteredCrops.map((item) => (
                  <article className="market-card" key={item.id}>
                    <div className="crop-card-top">
                      <div className="crop-icon">🌾</div>
                      <span className="demo-badge">DEMO</span>
                    </div>

                    <p className="crop-category">{item.category}</p>
                    <h3>{item.crop}</h3>

                    <div className="crop-price">
                      <strong>
                        ₹{item.price.toLocaleString("en-IN")}
                      </strong>
                      <span>/ {item.unit}</span>
                    </div>

                    <div className="market-location">
                      <span>📍</span>
                      <span>{item.market}</span>
                    </div>

                    <div className="price-date">
                      <span>Database date</span>
                      <strong>{item.date}</strong>
                    </div>

                    <button
                      type="button"
                      className="market-edit-button"
                      onClick={() => openEditForm(item)}
                    >
                      ✏️ Edit Price
                    </button>
                  </article>
                ))}
              </div>

              {filteredCrops.length === 0 && (
                <div className="empty-state">
                  <span>🔎</span>
                  <h3>No crops found</h3>
                  <p>Try another crop name, mandi, or category.</p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setCategory("All");
                      setSortOrder("default");
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </>
          )}

          <div className="market-info">
            <h3>📌 About these prices</h3>
            <p>
              Prices are retrieved from the AgriSphere AI PostgreSQL database
              through the Market API. These are demonstration values, not
              verified current mandi quotations, and should not be used for
              buying or selling decisions.
            </p>
          </div>
        </section>
      </main>

      <footer className="market-footer">
        © 2026 AgriSphere AI | Smart Agriculture Ecosystem
      </footer>
    </div>
  );
}

export default App;
