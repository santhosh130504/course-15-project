@echo off
echo ==========================================
echo Starting To-Do Tracker Application
echo ==========================================
echo.

REM Get the current directory where the script is located
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

REM Step 1: Check MySQL
echo Step 1: Checking MySQL...
sc query MySQL80 | find "RUNNING" >nul
if %errorlevel% equ 0 (
    echo [OK] MySQL is running
) else (
    echo [INFO] Starting MySQL...
    net start MySQL80
    timeout /t 3 /nobreak >nul
)

REM Step 2: Create databases
echo.
echo Step 2: Setting up databases...
mysql -u root -ppassword -e "CREATE DATABASE IF NOT EXISTS taskdb;" 2>nul
mysql -u root -ppassword -e "CREATE DATABASE IF NOT EXISTS userdb;" 2>nul
echo [OK] Databases ready

REM Step 3: Kill existing processes on ports
echo.
echo Step 3: Cleaning up ports...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8081" ^| find "LISTENING"') do taskkill /F /PID %%a 2>nul
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8082" ^| find "LISTENING"') do taskkill /F /PID %%a 2>nul
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do taskkill /F /PID %%a 2>nul
echo [OK] Ports cleared

REM Step 4: Start Task Service
echo.
echo Step 4: Starting Task Service (Port 8081)...
cd "%SCRIPT_DIR%task-service"
start /B cmd /c "mvn spring-boot:run > task-service.log 2>&1"
echo Task Service starting...

REM Step 5: Start User Service
echo.
echo Step 5: Starting User Service (Port 8082)...
cd "%SCRIPT_DIR%user-service"
start /B cmd /c "mvn spring-boot:run > user-service.log 2>&1"
echo User Service starting...

REM Step 6: Start Frontend
echo.
echo Step 6: Starting Frontend (Port 3000)...
cd "%SCRIPT_DIR%frontend"
start /B cmd /c "npm start > frontend.log 2>&1"
echo Frontend starting...

REM Wait for services to start
echo.
echo Waiting for services to start (60 seconds)...
timeout /t 60 /nobreak

REM Check if services are running
echo.
echo Step 7: Checking services...
echo.

netstat -an | find ":8081" | find "LISTENING" >nul
if %errorlevel% equ 0 (
    echo [OK] Task Service is running on port 8081
) else (
    echo [ERROR] Task Service failed to start. Check log: task-service\task-service.log
)

netstat -an | find ":8082" | find "LISTENING" >nul
if %errorlevel% equ 0 (
    echo [OK] User Service is running on port 8082
) else (
    echo [ERROR] User Service failed to start. Check log: user-service\user-service.log
)

netstat -an | find ":3000" | find "LISTENING" >nul
if %errorlevel% equ 0 (
    echo [OK] Frontend is running on port 3000
) else (
    echo [ERROR] Frontend failed to start. Check log: frontend\frontend.log
)

REM Wait a bit more for complete startup
echo.
echo Waiting 15 more seconds for services to fully initialize...
timeout /t 15 /nobreak >nul

REM Step 8: Setup test user
echo.
echo Step 8: Setting up test user...

curl -s -X POST http://localhost:8082/api/auth/login -H "Content-Type: application/json" -d "{\"username\":\"tester\",\"password\":\"Test@123\"}" > temp_response.txt 2>nul

findstr "token" temp_response.txt >nul
if %errorlevel% equ 0 (
    echo [OK] Test user already exists
) else (
    echo [INFO] Creating test user...
    curl -s -X POST http://localhost:8082/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"tester\",\"email\":\"tester@example.com\",\"password\":\"Test@123\",\"firstName\":\"Test\",\"lastName\":\"User\"}" > temp_response.txt 2>nul

    findstr "token" temp_response.txt >nul
    if %errorlevel% equ 0 (
        echo [OK] Test user created
    ) else (
        echo [ERROR] Failed to create test user
    )
)

del temp_response.txt 2>nul

echo.
echo ==========================================
echo APPLICATION IS READY!
echo ==========================================
echo.
echo Open your browser and go to:
echo    http://localhost:3000
echo.
echo TEST LOGIN CREDENTIALS:
echo    Username: tester
echo    Password: Test@123
echo.
echo API Endpoints:
echo    Task Service: http://localhost:8081
echo    User Service: http://localhost:8082
echo.
echo Logs:
echo    Task Service: %SCRIPT_DIR%task-service\task-service.log
echo    User Service: %SCRIPT_DIR%user-service\user-service.log
echo    Frontend: %SCRIPT_DIR%frontend\frontend.log
echo.
echo To stop all services, run: STOP_APP.bat
echo.
pause
