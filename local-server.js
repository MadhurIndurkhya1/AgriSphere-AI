const express = require("express");
const cors = require("cors");
const { spawn } = require("child_process");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());
app.use(express.json());

const services = [
  {
    name: "Crop Planning",
    folder: "backend/crop-planning",
    port: 5000,
  },
  {
    name: "Weather",
    folder: "backend/weather-prediction",
    port: 5001,
  },
  {
    name: "Market",
    folder: "backend/market",
    port: 5002,
  },
  {
    name: "AI Engine",
    folder: "backend/ai-engine",
    port: 5003,
  },
  {
    name: "Yield Prediction",
    folder: "backend/yield-prediction",
    port: 5004,
  },
];

const processes = [];

for (const service of services) {
  const serverPath = path.join(
    __dirname,
    service.folder,
    "server.js"
  );

  const child = spawn(
    process.execPath,
    [serverPath],
    {
      cwd: path.dirname(serverPath),
      env: {
        ...process.env,
        PORT: String(service.port),
        WEATHER_API_URL: `http://127.0.0.1:5001`,
      },
      stdio: "inherit",
    }
  );

  child.on("error", (error) => {
    console.error(`${service.name} failed:`, error.message);
  });

  child.on("exit", (code) => {
    console.log(`${service.name} exited with code ${code}`);
  });

  processes.push(child);
}

// API gateway
app.use("/api", async (req, res) => {
  const url = req.originalUrl;

  let targetPort = 5000;

  if (
  url.startsWith("/api/weather") ||
  url.startsWith("/api/locations")
) {
  targetPort = 5001;
} else if (url.startsWith("/api/market")) {
  targetPort = 5002;
} else if (url.startsWith("/api/ai")) {
  targetPort = 5003;
} else if (url.startsWith("/api/yield")) {
  targetPort = 5004;
}

const targetUrl = `http://127.0.0.1:${targetPort}${url}`;
  try {
    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        "Content-Type": "application/json",
      },
      body: ["GET", "HEAD"].includes(req.method)
        ? undefined
        : JSON.stringify(req.body),
    });

    const data = await response.text();

    res.status(response.status);
    res.type(response.headers.get("content-type") || "application/json");
    res.send(data);
  } catch (error) {
    console.error("Gateway error:", error.message);
    res.status(502).json({
      success: false,
      error: "Backend service unavailable",
    });
  }
});

app.get("/", (req, res) => {
  res.json({
    message: "AgriSphere AI local API is running",
    services: services.map((service) => service.name),
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Local gateway is healthy",
  });
});

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`AgriSphere Local Gateway running on port ${PORT}`);
});

function shutdown() {
  console.log("Shutting down services...");

  server.close();

  for (const child of processes) {
    child.kill();
  }

  process.exit(0);
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);