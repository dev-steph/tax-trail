@echo off
REM Tax Trail — create DB and import schema (XAMPP MySQL must be running)
set MYSQL=C:\xampp\mysql\bin\mysql.exe
if not exist "%MYSQL%" (
  echo mysql.exe not found at %MYSQL%
  echo Install/start XAMPP first.
  pause
  exit /b 1
)

echo Creating database tax-trail1...
"%MYSQL%" -u root -e "CREATE DATABASE IF NOT EXISTS `tax-trail1` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;"
if errorlevel 1 (
  echo FAILED: Is MySQL running in XAMPP?
  pause
  exit /b 1
)

echo Importing schema...
"%MYSQL%" -u root tax-trail1 < "%~dp0tax-trail1.sql"
if errorlevel 1 (
  echo FAILED importing tax-trail1.sql
  pause
  exit /b 1
)

echo.
echo OK — database ready.
echo 1. Start Apache + MySQL in XAMPP Control Panel
echo 2. Open http://localhost/tax-trail/
echo.
pause
