@echo off
echo ==========================================
echo Stopping To-Do Tracker Application
echo ==========================================
echo.

echo Stopping Task Service (Port 8081)...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8081" ^| find "LISTENING"') do (
    taskkill /F /PID %%a 2>nul
    if %errorlevel% equ 0 (
        echo [OK] Task Service stopped
    ) else (
        echo [INFO] Task Service was not running
    )
)

echo.
echo Stopping User Service (Port 8082)...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8082" ^| find "LISTENING"') do (
    taskkill /F /PID %%a 2>nul
    if %errorlevel% equ 0 (
        echo [OK] User Service stopped
    ) else (
        echo [INFO] User Service was not running
    )
)

echo.
echo Stopping Frontend (Port 3000)...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    taskkill /F /PID %%a 2>nul
    if %errorlevel% equ 0 (
        echo [OK] Frontend stopped
    ) else (
        echo [INFO] Frontend was not running
    )
)

echo.
echo ==========================================
echo All services stopped
echo ==========================================
echo.
pause
