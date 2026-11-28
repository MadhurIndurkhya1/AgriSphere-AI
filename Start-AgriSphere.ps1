$root = $PSScriptRoot
$services = @(
    @{ Name = "AgriSphere Local API"; Folder = $root; Command = "npm start" },
    @{ Name = "Main Dashboard"; Folder = "$root\frontend\crop-planning"; Command = "npm run dev -- --host 127.0.0.1 --port 5173" },
    @{ Name = "Market Dashboard"; Folder = "$root\frontend\crop-planning\market"; Command = "npm run dev -- --host 127.0.0.1 --port 5175" },
    @{ Name = "Weather Dashboard"; Folder = "$root\frontend\weather-prediction"; Command = "npm run dev -- --host 127.0.0.1 --port 5176" },
    @{ Name = "Yield Dashboard"; Folder = "$root\frontend\yield-prediction"; Command = "npm run dev -- --host 127.0.0.1 --port 5174" }
)

foreach ($service in $services) {
    if (!(Test-Path -LiteralPath $service.Folder)) {
        Write-Host "Folder not found: $($service.Folder)" -ForegroundColor Red
        continue
    }

    $command = "Set-Location -LiteralPath '$($service.Folder)'; $($service.Command)"
    Start-Process powershell.exe -ArgumentList @(
        "-NoExit",
        "-NoProfile",
        "-ExecutionPolicy", "Bypass",
        "-Command", $command
    )

    Write-Host "Started: $($service.Name)" -ForegroundColor Green
    Start-Sleep -Seconds 2
}

Write-Host ""
Write-Host "Local API: http://localhost:10000/health"
Write-Host "Main Dashboard: http://localhost:5173"
Write-Host "Yield Dashboard: http://localhost:5174"
Write-Host "Market Dashboard: http://localhost:5175"
Write-Host "Weather Dashboard: http://localhost:5176"
