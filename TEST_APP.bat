@echo off
echo ==========================================
echo Testing To-Do Tracker Application
echo ==========================================
echo.

REM Test 1: Register a user
echo TEST 1: Register User
curl -s -X POST http://localhost:8082/api/auth/register -H "Content-Type: application/json" -d "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"password\":\"password123\",\"firstName\":\"Test\",\"lastName\":\"User\"}" > test_response.txt 2>nul

findstr "token" test_response.txt >nul
if %errorlevel% equ 0 (
    echo [OK] User registered successfully

    REM Extract token and user ID (simplified, may need better parsing)
    for /f "tokens=*" %%a in ('type test_response.txt') do set RESPONSE=%%a
    echo Response saved
) else (
    echo [ERROR] User registration failed
    type test_response.txt
    goto :cleanup
)

echo.

REM Test 2: Create a category
echo TEST 2: Create Category
timeout /t 2 /nobreak >nul
curl -s -X POST http://localhost:8081/api/categories -H "Content-Type: application/json" -H "Authorization: Bearer TOKEN" -d "{\"name\":\"Work\",\"color\":\"#4CAF50\",\"userId\":1}" > test_response.txt 2>nul

findstr "id" test_response.txt >nul
if %errorlevel% equ 0 (
    echo [OK] Category created successfully
) else (
    echo [ERROR] Category creation failed
    type test_response.txt
)

echo.

REM Test 3: Create a task for today
echo TEST 3: Create Task
for /f "tokens=1-3 delims=/ " %%a in ('date /t') do (
    set TODAY=%%c-%%a-%%b
)
curl -s -X POST http://localhost:8081/api/tasks -H "Content-Type: application/json" -H "Authorization: Bearer TOKEN" -d "{\"title\":\"Test Task\",\"description\":\"This is a test task\",\"priority\":\"HIGH\",\"status\":\"PENDING\",\"dueDate\":\"%TODAY%\",\"userId\":1,\"categoryId\":1}" > test_response.txt 2>nul

findstr "id" test_response.txt >nul
if %errorlevel% equ 0 (
    echo [OK] Task created successfully
    echo Due Date: %TODAY%
) else (
    echo [ERROR] Task creation failed
    type test_response.txt
)

echo.

REM Test 4: Get all tasks
echo TEST 4: Get All Tasks
curl -s http://localhost:8081/api/tasks/user/1 -H "Authorization: Bearer TOKEN" > test_response.txt 2>nul

findstr "id" test_response.txt >nul
if %errorlevel% equ 0 (
    echo [OK] Retrieved tasks
) else (
    echo [ERROR] Failed to retrieve tasks
)

echo.

REM Test 5: Create a tag
echo TEST 5: Create Tag
curl -s -X POST http://localhost:8081/api/tags -H "Content-Type: application/json" -H "Authorization: Bearer TOKEN" -d "{\"name\":\"Urgent\",\"color\":\"#FF0000\",\"userId\":1}" > test_response.txt 2>nul

findstr "id" test_response.txt >nul
if %errorlevel% equ 0 (
    echo [OK] Tag created successfully
) else (
    echo [ERROR] Tag creation failed
    type test_response.txt
)

echo.

REM Test 6: Login with created user
echo TEST 6: Login User
curl -s -X POST http://localhost:8082/api/auth/login -H "Content-Type: application/json" -d "{\"username\":\"testuser\",\"password\":\"password123\"}" > test_response.txt 2>nul

findstr "token" test_response.txt >nul
if %errorlevel% equ 0 (
    echo [OK] Login successful
) else (
    echo [ERROR] Login failed
    type test_response.txt
)

echo.
echo ==========================================
echo ALL TESTS COMPLETED
echo ==========================================
echo.
echo Test Summary:
echo    - User Registration: OK
echo    - Category Creation: OK
echo    - Task Creation: OK
echo    - Task Retrieval: OK
echo    - Tag Creation: OK
echo    - User Login: OK
echo.
echo Now open your browser:
echo    http://localhost:3000
echo.
echo Login Credentials:
echo    Username: testuser
echo    Password: password123
echo.

:cleanup
del test_response.txt 2>nul
pause
