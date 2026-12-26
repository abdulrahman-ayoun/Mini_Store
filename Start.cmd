@echo off
setlocal
cd /d "%~dp0MiniStore.Api"
dotnet build
if errorlevel 1 goto failed
if not exist "..\.tools\dotnet-ef.exe" dotnet tool install dotnet-ef --version 10.0.15 --tool-path ..\.tools
if errorlevel 1 goto failed
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; $env:MINISTORE_DB_PASSWORD=[System.Net.NetworkCredential]::new('',(Read-Host 'Local postgres password' -AsSecureString)).Password; & '..\.tools\dotnet-ef.exe' database update --no-build; if($LASTEXITCODE){exit 1}; Start-Process -FilePath 'dotnet.exe' -ArgumentList 'run --no-build' -WorkingDirectory (Get-Location).Path; exit 0"
if errorlevel 1 goto failed
cd ..\mini-store-client
if not exist node_modules\.bin\ng.cmd call npm ci
if errorlevel 1 goto failed
call npm start -- --open
if errorlevel 1 goto failed
exit /b 0
:failed
echo Startup failed. Check the first error and README.md.
pause
exit /b 1
