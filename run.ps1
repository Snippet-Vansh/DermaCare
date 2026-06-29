$root = "C:\Users\LOQ\DermaCare"

Write-Host "Starting DermaCare Backend..."
$server = Start-Process -FilePath "cmd.exe" -ArgumentList "/c node server/index.js" -WorkingDirectory $root -WindowStyle Normal -PassThru

Start-Sleep -Seconds 2

Write-Host "Starting DermaCare Frontend..."
$client = Start-Process -FilePath "cmd.exe" -ArgumentList "/c npx vite --host" -WorkingDirectory $root -WindowStyle Normal -PassThru

Write-Host ""
Write-Host "DermaCare is running!"
Write-Host "Frontend: http://localhost:5173"
Write-Host "Backend:  http://localhost:5000"
Write-Host ""
Write-Host "Press any key to stop..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Stop-Process -Id $server.Id -Force -ErrorAction SilentlyContinue
Stop-Process -Id $client.Id -Force -ErrorAction SilentlyContinue
