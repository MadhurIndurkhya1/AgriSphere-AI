# Member 2: Crop Planning and Yield Prediction

## Scope reflected in the project files

The source tree contains Crop Planning and Yield Prediction frontends and backends, plus an AI Engine recommendation endpoint. This guide describes those modules and their integration with the local gateway, PostgreSQL, and Weather service. It does not claim that Member 2 authored every shared service or infrastructure component.

## Modules

### Crop Planning

`backend/crop-planning/server.js` exposes crop retrieval and recommendation endpoints. It selects a verified India-wide crop/season yield benchmark, derives yield per acre and total yield, and looks up the latest stored matching mandi price with the verified cultivation-cost record. Revenue, cost, and return are indicative estimates based on A2+FL cultivation cost; they are not guaranteed net profit. Soil and irrigation are captured but do not adjust benchmark yield.

The React interface is in `frontend/crop-planning/` and calls the local gateway on port 10000.

### Yield Prediction

`backend/yield-prediction/server.js` accepts crop, soil, season, farm area, and irrigation; selects a verified India-wide seasonal benchmark (or annual fallback); saves predictions; and provides prediction history. It fetches weather for display/context, but weather does not change benchmark yield.

The calculation preserves precision until after multiplication: benchmark kg/hectare are converted to tonnes/acre by dividing by `2471.0538`. The displayed per-acre result is rounded to two decimals. Total production uses the unrounded tonnes-per-acre value multiplied by acreage, then is rounded to two decimals.

The React interface is in `frontend/yield-prediction/` and runs on port 5174.

### AI recommendation integration

`backend/ai-engine/server.js` provides `/api/ai/recommend` and requests weather context from the Weather service on port 5001. The gateway starts the AI Engine on port 5003.

## Architecture and ports

The root `local-server.js` starts five backend services and provides gateway routing. `Start-AgriSphere.ps1` also starts four Vite frontends.

| Component | Port |
|---|---:|
| Crop Planning backend | 5000 |
| Weather backend | 5001 |
| Market backend | 5002 |
| AI Engine backend | 5003 |
| Yield Prediction backend | 5004 |
| Local API gateway | 10000 |
| Crop Planning frontend | 5173 |
| Yield Prediction frontend | 5174 |
| Market frontend | 5175 |
| Weather frontend | 5176 |

The frontends use `http://localhost:10000`; gateway health is `/health`.

## PostgreSQL and configuration

The verified local database is `agrisphere_ai`. The verified instance contained these nine populated tables:

| Table | Verified records |
|---|---:|
| `crops` | 20 |
| `crop_yield_benchmarks` | 32 |
| `cultivation_costs` | 7 |
| `market_prices` | 10 |
| `recommendations` | 5 |
| `yield_predictions` | 36 |
| `crop_suitability` | 28 |
| `farm_condition_coverage` | 60 |
| `weather` | 21 |

Counts describe the verified instance and may change as it is used.



### Fresh database setup and environment

`database/schema.sql` and `database/data.sql` are plain-SQL exports of the verified `agrisphere_ai` database. The schema includes all nine public tables and their constraints, indexes, and sequences; the data file includes their exported records. Restore to a new empty database from the project root using PostgreSQL command-line tools:

```powershell
createdb -h localhost -p 5432 -U postgres agrisphere_ai
if ($LASTEXITCODE -ne 0) { throw "Database creation failed; stop here and choose a new database name." }
psql -h localhost -p 5432 -U postgres -d agrisphere_ai -v ON_ERROR_STOP=1 -c "DROP SCHEMA public CASCADE;"
if ($LASTEXITCODE -ne 0) { throw "Schema preparation failed; stop here." }
psql -h localhost -p 5432 -U postgres -d agrisphere_ai -v ON_ERROR_STOP=1 -f database/schema.sql
if ($LASTEXITCODE -ne 0) { throw "Schema import failed; stop here." }
psql -h localhost -p 5432 -U postgres -d agrisphere_ai -v ON_ERROR_STOP=1 -f database/data.sql
if ($LASTEXITCODE -ne 0) { throw "Data import failed; stop here." }
```

Use the correct local host, port, and PostgreSQL role; commands prompt for a password when needed. Run the `DROP SCHEMA` command only against the newly created, empty database so the dump can recreate its `public` schema. Do not put passwords in the SQL files or command history.

For each of `backend/crop-planning`, `backend/market`, `backend/weather-prediction`, and `backend/yield-prediction`, copy `.env.example` to `.env` and set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME=agrisphere_ai`. Keep actual credentials in those local `.env` files. The AI Engine does not connect directly to PostgreSQL.

The export reflects database contents at export time. The verified counts at export were crops (20), crop_yield_benchmarks (32), cultivation_costs (7), market_prices (10), recommendations (5), yield_predictions (36), crop_suitability (28), farm_condition_coverage (60), and weather (21). Runtime-created records can change these counts.

## Install and run

Requirements: Windows/PowerShell, Node.js and npm, and PostgreSQL 18.x (the export was generated with PostgreSQL 18.6) with an initialized `agrisphere_ai` database.

From the project root, install dependencies:

```powershell
$packages = @(
  '.',
  'backend/crop-planning', 'backend/market', 'backend/weather-prediction',
  'backend/ai-engine', 'backend/yield-prediction',
  'frontend/crop-planning', 'frontend/crop-planning/market',
  'frontend/weather-prediction', 'frontend/yield-prediction'
)
foreach ($folder in $packages) {
  Push-Location $folder
  npm install
  Pop-Location
}
```

Configure the service `.env` files, then run:

```powershell
.\Start-AgriSphere.ps1
```

Open Crop Planning at `http://localhost:5173` and Yield Prediction at `http://localhost:5174`. Market and Weather dashboards run at ports 5175 and 5176. Gateway health: `http://localhost:10000/health`.

For only the gateway and backend services, run `npm start` in the project root.

## Main API routes

| Module | Gateway paths |
|---|---|
| Crop Planning | `GET /api/crops`, `POST /api/recommendation` |
| Weather | `/api/weather` |
| Market | `/api/market` |
| AI Engine | `POST /api/ai/recommend` |
| Yield Prediction | `POST /api/yield/predict`, `GET /api/yield/history` |

## Estimate limitations

- Yield prediction uses verified India-wide benchmark values; it is an estimate, not a farm-specific guarantee.
- Soil and irrigation are recorded but do not change benchmark yield in this implementation.
- Weather is contextual and does not change the yield calculation.
- Crop Planning financial estimates use stored mandi prices and A2+FL cultivation costs. Prices may be stale; returns are indicative and are not guaranteed net profit.
