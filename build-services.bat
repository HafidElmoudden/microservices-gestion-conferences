@echo off
echo Building all services...
echo.

echo [1/5] Building discovery-service...
cd discovery-service
call mvn clean package -DskipTests
if %ERRORLEVEL% NEQ 0 (
    echo Error building discovery-service
    exit /b 1
)
cd ..

echo.
echo [2/5] Building config-service...
cd config-service
call mvn clean package -DskipTests
if %ERRORLEVEL% NEQ 0 (
    echo Error building config-service
    exit /b 1
)
cd ..

echo.
echo [3/5] Building gateway-service...
cd gateway-service
call mvn clean package -DskipTests
if %ERRORLEVEL% NEQ 0 (
    echo Error building gateway-service
    exit /b 1
)
cd ..

echo.
echo [4/5] Building keynote-service...
cd keynote-service
call mvn clean package -DskipTests
if %ERRORLEVEL% NEQ 0 (
    echo Error building keynote-service
    exit /b 1
)
cd ..

echo.
echo [5/5] Building conference-service...
cd conference-service
call mvn clean package -DskipTests
if %ERRORLEVEL% NEQ 0 (
    echo Error building conference-service
    exit /b 1
)
cd ..

echo.
echo ========================================
echo All services built successfully!
echo ========================================
echo.
echo Now run: docker-compose up -d
