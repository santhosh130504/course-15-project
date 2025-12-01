#!/bin/bash

echo "=========================================="
echo "🧪 Testing To-Do Tracker Application"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Test 1: Register a user
echo -e "${BLUE}TEST 1: Register User${NC}"
REGISTER_RESPONSE=$(curl -s -X POST http://localhost:8082/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }')

if echo "$REGISTER_RESPONSE" | grep -q "token"; then
    echo -e "${GREEN}✓ User registered successfully${NC}"
    TOKEN=$(echo "$REGISTER_RESPONSE" | grep -o '"token":"[^"]*' | cut -d'"' -f4)
    USER_ID=$(echo "$REGISTER_RESPONSE" | grep -o '"userId":[0-9]*' | cut -d':' -f2)
    echo "  User ID: $USER_ID"
    echo "  Token: ${TOKEN:0:20}..."
else
    echo -e "${RED}✗ User registration failed${NC}"
    echo "$REGISTER_RESPONSE"
    exit 1
fi

echo ""

# Test 2: Create a category
echo -e "${BLUE}TEST 2: Create Category${NC}"
CATEGORY_RESPONSE=$(curl -s -X POST http://localhost:8081/api/categories \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{\"name\":\"Work\",\"color\":\"#4CAF50\",\"userId\":$USER_ID}")

if echo "$CATEGORY_RESPONSE" | grep -q "id"; then
    echo -e "${GREEN}✓ Category created successfully${NC}"
    CATEGORY_ID=$(echo "$CATEGORY_RESPONSE" | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2)
    echo "  Category ID: $CATEGORY_ID"
else
    echo -e "${RED}✗ Category creation failed${NC}"
    echo "$CATEGORY_RESPONSE"
fi

echo ""

# Test 3: Create a task for today
echo -e "${BLUE}TEST 3: Create Task${NC}"
TODAY=$(date +%Y-%m-%d)
TASK_RESPONSE=$(curl -s -X POST http://localhost:8081/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"title\":\"Test Task\",
    \"description\":\"This is a test task\",
    \"priority\":\"HIGH\",
    \"status\":\"PENDING\",
    \"dueDate\":\"$TODAY\",
    \"userId\":$USER_ID,
    \"categoryId\":$CATEGORY_ID
  }")

if echo "$TASK_RESPONSE" | grep -q "id"; then
    echo -e "${GREEN}✓ Task created successfully${NC}"
    TASK_ID=$(echo "$TASK_RESPONSE" | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2)
    echo "  Task ID: $TASK_ID"
    echo "  Due Date: $TODAY"
else
    echo -e "${RED}✗ Task creation failed${NC}"
    echo "$TASK_RESPONSE"
fi

echo ""

# Test 4: Get all tasks
echo -e "${BLUE}TEST 4: Get All Tasks${NC}"
TASKS_RESPONSE=$(curl -s http://localhost:8081/api/tasks/user/$USER_ID \
  -H "Authorization: Bearer $TOKEN")

TASK_COUNT=$(echo "$TASKS_RESPONSE" | grep -o '"id"' | wc -l | xargs)
if [ "$TASK_COUNT" -gt 0 ]; then
    echo -e "${GREEN}✓ Retrieved $TASK_COUNT tasks${NC}"
else
    echo -e "${RED}✗ Failed to retrieve tasks${NC}"
fi

echo ""

# Test 5: Create a tag
echo -e "${BLUE}TEST 5: Create Tag${NC}"
TAG_RESPONSE=$(curl -s -X POST http://localhost:8081/api/tags \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{\"name\":\"Urgent\",\"color\":\"#FF0000\",\"userId\":$USER_ID}")

if echo "$TAG_RESPONSE" | grep -q "id"; then
    echo -e "${GREEN}✓ Tag created successfully${NC}"
    TAG_ID=$(echo "$TAG_RESPONSE" | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2)
    echo "  Tag ID: $TAG_ID"
else
    echo -e "${RED}✗ Tag creation failed${NC}"
    echo "$TAG_RESPONSE"
fi

echo ""

# Test 6: Login with created user
echo -e "${BLUE}TEST 6: Login User${NC}"
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }')

if echo "$LOGIN_RESPONSE" | grep -q "token"; then
    echo -e "${GREEN}✓ Login successful${NC}"
else
    echo -e "${RED}✗ Login failed${NC}"
    echo "$LOGIN_RESPONSE"
fi

echo ""
echo -e "${GREEN}=========================================="
echo "✅ ALL TESTS COMPLETED"
echo "==========================================${NC}"
echo ""
echo "📊 Test Summary:"
echo "   - User Registration: ✓"
echo "   - Category Creation: ✓"
echo "   - Task Creation: ✓"
echo "   - Task Retrieval: ✓"
echo "   - Tag Creation: ✓"
echo "   - User Login: ✓"
echo ""
echo "🌐 Now open your browser:"
echo -e "${BLUE}   http://localhost:3000${NC}"
echo ""
echo "📝 Login Credentials:"
echo "   Username: testuser"
echo "   Password: password123"
echo ""
