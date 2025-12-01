#!/bin/bash

echo "======================================"
echo "To-Do Tracker Demo Setup"
echo "======================================"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}Step 1: Setting up databases in MySQL${NC}"
echo "Please run these commands in MySQL Workbench:"
echo ""
echo "CREATE DATABASE IF NOT EXISTS taskdb;"
echo "CREATE DATABASE IF NOT EXISTS userdb;"
echo "SHOW DATABASES;"
echo ""
echo -e "${GREEN}Press Enter after you've created the databases in MySQL Workbench...${NC}"
read

echo ""
echo -e "${BLUE}Step 2: Starting Task Service (Port 8081)${NC}"
echo "Opening Terminal 1..."
osascript -e 'tell application "Terminal" to do script "cd /Users/da-studio2/Desktop/NIIT/my-to-do-tracker/task-service && echo \"Starting Task Service...\" && mvn spring-boot:run"'

echo ""
echo "Waiting 10 seconds for Task Service to start..."
sleep 10

echo ""
echo -e "${BLUE}Step 3: Starting User Service (Port 8082)${NC}"
echo "Opening Terminal 2..."
osascript -e 'tell application "Terminal" to do script "cd /Users/da-studio2/Desktop/NIIT/my-to-do-tracker/user-service && echo \"Starting User Service...\" && mvn spring-boot:run"'

echo ""
echo "Waiting 10 seconds for User Service to start..."
sleep 10

echo ""
echo -e "${GREEN}======================================"
echo "Services should be running!"
echo "======================================${NC}"
echo ""
echo "Task Service: http://localhost:8081"
echo "User Service: http://localhost:8082"
echo ""
echo -e "${BLUE}Step 4: Testing with sample data${NC}"
echo ""
echo "Press Enter to create sample data..."
read

# Register user
echo "Creating user..."
curl -X POST http://localhost:8082/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }' 2>/dev/null | json_pp

echo ""
echo ""

# Create category
echo "Creating category..."
curl -X POST http://localhost:8081/api/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Work",
    "color": "#FF5733",
    "userId": 1
  }' 2>/dev/null | json_pp

echo ""
echo ""

# Create tasks
echo "Creating tasks..."
curl -X POST http://localhost:8081/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete capstone project",
    "description": "Finish all microservices and documentation",
    "priority": "HIGH",
    "status": "IN_PROGRESS",
    "dueDate": "2025-10-20",
    "userId": 1,
    "categoryId": 1
  }' 2>/dev/null | json_pp

echo ""

curl -X POST http://localhost:8081/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write unit tests",
    "description": "Add test coverage for all services",
    "priority": "MEDIUM",
    "status": "PENDING",
    "dueDate": "2025-10-25",
    "userId": 1,
    "categoryId": 1
  }' 2>/dev/null | json_pp

echo ""

curl -X POST http://localhost:8081/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Deploy to production",
    "description": "Set up Docker and deploy services",
    "priority": "HIGH",
    "status": "PENDING",
    "dueDate": "2025-10-30",
    "userId": 1,
    "categoryId": 1
  }' 2>/dev/null | json_pp

echo ""
echo ""
echo -e "${GREEN}======================================"
echo "Sample data created!"
echo "======================================${NC}"
echo ""
echo "Now check MySQL Workbench:"
echo ""
echo "USE userdb;"
echo "SELECT * FROM users;"
echo ""
echo "USE taskdb;"
echo "SELECT * FROM tasks;"
echo "SELECT * FROM categories;"
echo ""
echo -e "${BLUE}Demo is ready for your mentor!${NC}"
