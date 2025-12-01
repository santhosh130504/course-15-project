#!/bin/bash

echo "=========================================="
echo "Creating Demo Data for To-Do Tracker"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Wait for services to be ready
echo -e "${YELLOW}Waiting for services to start...${NC}"
sleep 5

# Check if services are running
echo "Checking Task Service..."
if curl -s http://localhost:8081/api/tasks/ping > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Task Service is running${NC}"
else
    echo -e "${YELLOW}⚠ Task Service not ready yet, waiting...${NC}"
    sleep 10
fi

echo "Checking User Service..."
if curl -s http://localhost:8082/api/auth/ping > /dev/null 2>&1; then
    echo -e "${GREEN}✓ User Service is running${NC}"
else
    echo -e "${YELLOW}⚠ User Service not ready yet, waiting...${NC}"
    sleep 10
fi

echo ""
echo -e "${BLUE}=========================================="
echo "1. Creating User Account"
echo "==========================================${NC}"

curl -X POST http://localhost:8082/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "demo_user",
    "email": "demo@todotracker.com",
    "password": "password123",
    "firstName": "Demo",
    "lastName": "User"
  }' 2>/dev/null | python3 -m json.tool

echo ""
echo ""
echo -e "${BLUE}=========================================="
echo "2. Creating Category"
echo "==========================================${NC}"

curl -X POST http://localhost:8081/api/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Work",
    "color": "#FF5733",
    "userId": 1
  }' 2>/dev/null | python3 -m json.tool

echo ""
echo ""
echo -e "${BLUE}=========================================="
echo "3. Creating Tasks"
echo "==========================================${NC}"

echo ""
echo "Creating Task 1: Complete Capstone Project (HIGH Priority)..."
curl -X POST http://localhost:8081/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete Capstone Project",
    "description": "Finish microservices implementation and documentation",
    "priority": "HIGH",
    "status": "IN_PROGRESS",
    "dueDate": "2025-10-20",
    "userId": 1,
    "categoryId": 1
  }' 2>/dev/null | python3 -m json.tool

echo ""
echo ""
echo "Creating Task 2: Write Unit Tests (MEDIUM Priority)..."
curl -X POST http://localhost:8081/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write Unit Tests",
    "description": "Add test coverage for all microservices",
    "priority": "MEDIUM",
    "status": "PENDING",
    "dueDate": "2025-10-25",
    "userId": 1,
    "categoryId": 1
  }' 2>/dev/null | python3 -m json.tool

echo ""
echo ""
echo "Creating Task 3: Deploy to Production (HIGH Priority)..."
curl -X POST http://localhost:8081/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Deploy to Production",
    "description": "Set up Docker and deploy services to cloud",
    "priority": "HIGH",
    "status": "PENDING",
    "dueDate": "2025-10-30",
    "userId": 1,
    "categoryId": 1
  }' 2>/dev/null | python3 -m json.tool

echo ""
echo ""
echo "Creating Task 4: Code Review (LOW Priority)..."
curl -X POST http://localhost:8081/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Code Review",
    "description": "Review and refactor code for best practices",
    "priority": "LOW",
    "status": "PENDING",
    "dueDate": "2025-11-05",
    "userId": 1,
    "categoryId": 1
  }' 2>/dev/null | python3 -m json.tool

echo ""
echo ""
echo -e "${GREEN}=========================================="
echo "✓ Demo Data Created Successfully!"
echo "==========================================${NC}"
echo ""
echo -e "${YELLOW}Now open MySQL Workbench and run:${NC}"
echo ""
echo "USE userdb;"
echo "SELECT * FROM users;"
echo ""
echo "USE taskdb;"
echo "SELECT * FROM categories;"
echo "SELECT * FROM tasks;"
echo ""
echo -e "${BLUE}Or view all tasks nicely:${NC}"
echo ""
echo "SELECT id, title, priority, status, due_date FROM tasks ORDER BY priority DESC;"
echo ""
