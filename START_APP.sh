#!/bin/bash

echo "=========================================="
echo "🚀 Starting To-Do Tracker Application"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check MySQL
echo -e "${BLUE}Step 1: Checking MySQL...${NC}"
if brew services list | grep -q "mysql.*started"; then
    echo -e "${GREEN}✓ MySQL is running${NC}"
else
    echo -e "${YELLOW}Starting MySQL...${NC}"
    brew services start mysql
    sleep 3
fi

# Create databases
echo ""
echo -e "${BLUE}Step 2: Setting up databases...${NC}"
mysql -u root -ppassword -e "CREATE DATABASE IF NOT EXISTS taskdb;" 2>/dev/null
mysql -u root -ppassword -e "CREATE DATABASE IF NOT EXISTS userdb;" 2>/dev/null
echo -e "${GREEN}✓ Databases ready${NC}"

# Kill existing processes on ports
echo ""
echo -e "${BLUE}Step 3: Cleaning up ports...${NC}"
lsof -ti:8081 | xargs kill -9 2>/dev/null
lsof -ti:8082 | xargs kill -9 2>/dev/null
lsof -ti:3000 | xargs kill -9 2>/dev/null
echo -e "${GREEN}✓ Ports cleared${NC}"

# Start Task Service
echo ""
echo -e "${BLUE}Step 4: Starting Task Service (Port 8081)...${NC}"
cd /Users/da-studio2/Desktop/NIIT/my-to-do-tracker/task-service
nohup mvn spring-boot:run > /tmp/task-service.log 2>&1 &
TASK_PID=$!
echo "Task Service PID: $TASK_PID"

# Start User Service
echo ""
echo -e "${BLUE}Step 5: Starting User Service (Port 8082)...${NC}"
cd /Users/da-studio2/Desktop/NIIT/my-to-do-tracker/user-service
nohup mvn spring-boot:run > /tmp/user-service.log 2>&1 &
USER_PID=$!
echo "User Service PID: $USER_PID"

# Start Frontend
echo ""
echo -e "${BLUE}Step 6: Starting Frontend (Port 3000)...${NC}"
cd /Users/da-studio2/Desktop/NIIT/my-to-do-tracker/frontend
nohup npm start > /tmp/frontend.log 2>&1 &
FRONTEND_PID=$!
echo "Frontend PID: $FRONTEND_PID"

# Wait for services to start
echo ""
echo -e "${YELLOW}Waiting for services to start (45 seconds)...${NC}"
for i in {45..1}; do
    echo -ne "\rTime remaining: $i seconds "
    sleep 1
done
echo ""

# Check if services are running
echo ""
echo -e "${BLUE}Step 7: Checking services...${NC}"
echo ""

if lsof -ti:8081 > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Task Service is running on port 8081${NC}"
else
    echo -e "${RED}✗ Task Service failed to start. Check logs: tail -f /tmp/task-service.log${NC}"
fi

if lsof -ti:8082 > /dev/null 2>&1; then
    echo -e "${GREEN}✓ User Service is running on port 8082${NC}"
else
    echo -e "${RED}✗ User Service failed to start. Check logs: tail -f /tmp/user-service.log${NC}"
fi

if lsof -ti:3000 > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Frontend is running on port 3000${NC}"
else
    echo -e "${RED}✗ Frontend failed to start. Check logs: tail -f /tmp/frontend.log${NC}"
fi

# Create test user and sample data
echo ""
echo -e "${BLUE}Step 8: Setting up test user...${NC}"

# Check if test user exists, if not create it
TEST_LOGIN=$(curl -s -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"tester","password":"Test@123"}')

if echo "$TEST_LOGIN" | grep -q "token"; then
    echo -e "${GREEN}✓ Test user already exists${NC}"
    TOKEN=$(echo "$TEST_LOGIN" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
    USER_ID=$(echo "$TEST_LOGIN" | grep -o '"userId":[0-9]*' | cut -d':' -f2)
else
    echo -e "${YELLOW}Creating test user...${NC}"
    REGISTER_RESPONSE=$(curl -s -X POST http://localhost:8082/api/auth/register \
      -H "Content-Type: application/json" \
      -d '{
        "username": "tester",
        "email": "tester@example.com",
        "password": "Test@123",
        "firstName": "Test",
        "lastName": "User"
      }')

    if echo "$REGISTER_RESPONSE" | grep -q "token"; then
        TOKEN=$(echo "$REGISTER_RESPONSE" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
        USER_ID=$(echo "$REGISTER_RESPONSE" | grep -o '"userId":[0-9]*' | cut -d':' -f2)
        echo -e "${GREEN}✓ Test user created (ID: $USER_ID)${NC}"

        # Create sample category
        echo -e "${YELLOW}Creating sample data...${NC}"
        curl -s -X POST http://localhost:8081/api/categories \
          -H "Content-Type: application/json" \
          -H "Authorization: Bearer $TOKEN" \
          -d "{\"name\":\"Personal\",\"color\":\"#4CAF50\",\"userId\":$USER_ID}" > /dev/null

        # Create sample tasks
        TODAY=$(date +%Y-%m-%d)
        curl -s -X POST http://localhost:8081/api/tasks \
          -H "Content-Type: application/json" \
          -H "Authorization: Bearer $TOKEN" \
          -d "{\"title\":\"Welcome to Todo Tracker\",\"description\":\"Start organizing your tasks!\",\"priority\":\"MEDIUM\",\"status\":\"PENDING\",\"dueDate\":\"$TODAY\",\"userId\":$USER_ID}" > /dev/null

        echo -e "${GREEN}✓ Sample data created${NC}"
    else
        echo -e "${RED}✗ Failed to create test user${NC}"
    fi
fi

echo ""
echo -e "${GREEN}=========================================="
echo "✅ APPLICATION IS READY!"
echo "==========================================${NC}"
echo ""
echo "🌐 Open your browser and go to:"
echo -e "${BLUE}   http://localhost:3000${NC}"
echo ""
echo -e "${GREEN}📝 TEST LOGIN CREDENTIALS:${NC}"
echo -e "   ${YELLOW}Username: tester${NC}"
echo -e "   ${YELLOW}Password: Test@123${NC}"
echo ""
echo "📊 API Endpoints:"
echo "   Task Service: http://localhost:8081"
echo "   User Service: http://localhost:8082"
echo ""
echo "📝 Logs:"
echo "   Task Service: tail -f /tmp/task-service.log"
echo "   User Service: tail -f /tmp/user-service.log"
echo "   Frontend: tail -f /tmp/frontend.log"
echo ""
echo "🛑 To stop all services, run:"
echo "   ./STOP_APP.sh"
echo ""
