@echo off
echo ==========================================
echo My To-Do Tracker - Diagnostic Tool
echo ==========================================
echo.
echo Running system diagnostics...
echo.

echo ========== Java Version ==========
java -version 2>&1
echo.

echo ========== Maven Version ==========
mvn -version 2>&1
echo.

echo ========== MySQL Version ==========
mysql -V 2>&1
echo.

echo ========== MySQL Service Status ==========
sc query MySQL80 2>&1
echo.

echo ========== Port Usage Check ==========
echo Checking port 8081 (Task Service):
netstat -ano | findstr :8081
echo.
echo Checking port 8082 (User Service):
netstat -ano | findstr :8082
echo.
echo Checking port 3000 (Frontend):
netstat -ano | findstr :3000
echo.

echo ========== Database Check ==========
echo Attempting to connect to MySQL...
mysql -u root -ppassword -e "SHOW DATABASES;" 2>&1
echo.

echo ========== Environment Variables ==========
echo JAVA_HOME: %JAVA_HOME%
echo MAVEN_HOME: %MAVEN_HOME%
echo PATH (first 500 chars): %PATH:~0,500%
echo.

echo ==========================================
echo Diagnostic Complete
echo ==========================================
echo.
echo Save this output and share it if you need help troubleshooting.
echo.
pause
