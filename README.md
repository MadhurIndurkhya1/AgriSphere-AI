# AgriSphere AI

AgriSphere AI is a local agricultural decision-support project with crop planning, weather, market records, AI recommendations, and yield prediction. It uses React/Vite frontends, Node.js/Express services, a local API gateway, and PostgreSQL.

## Features

- Crop recommendations using farm inputs and verified India-wide crop-yield benchmarks.
- Yield prediction with saved history; weather is shown as context.
- Weather information supplied by Open-Meteo through the Weather service.
- Market-price record management using values stored in PostgreSQL.
- A local gateway routes frontend API requests to backend services.

Yield estimates are benchmark-based estimates, not guarantees. Soil and irrigation are recorded but do not adjust benchmark yield in the current calculation.

## Requirements

- Windows with PowerShell (for `Start-AgriSphere.ps1`)
- Node.js and npm
- PostgreSQL 18.x (export generated with PostgreSQL 18.6)
- A database named `agrisphere_ai`

## Database and configuration

The running project was verified against a local PostgreSQL database named `agrisphere_ai`. It contained nine populated tables: `crops` (20), `crop_yield_benchmarks` (32), `cultivation_costs` (7), `market_prices` (10), `recommendations` (5), `yield_predictions` (36), `crop_suitability` (28), `farm_condition_coverage` (60), and `weather` (21). Counts are from the verified database and can change as records are added.



The checked-in `database/schema.sql` and `database/data.sql` are separate plain-SQL exports from the verified `agrisphere_ai` database. They include all nine public tables, their constraints, indexes, sequences, and current data. Restore into a new empty database from the project root (PostgreSQL client tools `createdb` and `psql` must be on `PATH`):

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

Replace `postgres` and the host/port as needed for the local PostgreSQL installation. These commands prompt for a password when required; do not put credentials in the SQL exports or command history. Run the `DROP SCHEMA` command only against the newly created, empty database so the dump can recreate its `public` schema. The data export contains the verified records, including operational history present when it was exported; counts may change as the application runs.

The four database-connected services each need a local `.env`: `backend/crop-planning`, `backend/market`, `backend/weather-prediction`, and `backend/yield-prediction`. Copy the corresponding `.env.example` to `.env` and set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME=agrisphere_ai`. Set `DB_PASSWORD` to the local PostgreSQL password. Keep `.env` files private and out of exports. The AI Engine does not connect directly to PostgreSQL.

## Install dependencies

From the project root in PowerShell:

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

## Run locally

After configuring the database, start the services and frontends:

```powershell
.\Start-AgriSphere.ps1
```

The launcher runs the API gateway and five backends, and opens four frontend development servers. Main Crop Planning dashboard: `http://localhost:5173`; Yield Prediction: `http://localhost:5174`.

| Component | Port | Local address |
|---|---:|---|
| Crop Planning API | 5000 | `http://localhost:5000` |
| Weather API | 5001 | `http://localhost:5001` |
| Market API | 5002 | `http://localhost:5002` |
| AI Engine | 5003 | `http://localhost:5003` |
| Yield Prediction API | 5004 | `http://localhost:5004` |
| Local API gateway | 10000 | `http://localhost:10000` |
| Crop Planning dashboard | 5173 | `http://localhost:5173` |
| Yield Prediction frontend | 5174 | `http://localhost:5174` |
| Market frontend | 5175 | `http://localhost:5175` |
| Weather frontend | 5176 | `http://localhost:5176` |

The frontends call the gateway at port 10000. For an API-only run, execute `npm start` from the project root. Health check: `http://localhost:10000/health`.

## Calculations and financial estimates

Yield Prediction converts the benchmark from kilograms per hectare to tonnes per acre using `kg/ha ÷ 2471.0538`. It displays yield per acre rounded to two decimal places, but calculates total production from the unrounded exact tonnes-per-acre value multiplied by farm area, then rounds the total to two decimal places. Weather does not alter the benchmark calculation.

Crop Planning financial estimates use the latest matching stored mandi price and the verified A2+FL cultivation-cost record. The result is indicative, not guaranteed net profit; stored prices are not a promise of current market realizations. Soil and irrigation do not adjust the national benchmark yield in this implementation.

## Member 2 contribution (based on source files)

The files support describing Member 2's work as the Crop Planning and Yield Prediction modules and their integration:

- `backend/crop-planning/server.js` retrieves crops and verified yield benchmarks, returns crop estimates, and calculates indicative financial values from stored mandi prices and A2+FL cultivation costs.
- `frontend/crop-planning/` provides the Crop Planning dashboard and uses the local gateway.
- `backend/yield-prediction/server.js` validates inputs, selects a verified India-wide seasonal or annual benchmark, calculates and saves predictions, retrieves history, and includes weather as context.
- `frontend/yield-prediction/` provides the yield interface and uses the gateway.
- `backend/ai-engine/server.js` provides an AI recommendation endpoint that obtains weather context from the Weather service.

This describes implementation visible in the project. It does not assign authorship of shared infrastructure or claim tests beyond verification recorded for the running project.

## Gateway API paths

At `http://localhost:10000`: `/api/crops` and `/api/recommendation` route to Crop Planning; `/api/weather` to Weather; `/api/market` to Market; `/api/ai` to the AI Engine; `/api/yield` to Yield Prediction.
