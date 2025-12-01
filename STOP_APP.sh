#!/bin/bash

echo "=========================================="
echo "🛑 Stopping To-Do Tracker Application"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

# Stop services
echo "Stopping Task Service (Port 8081)..."
lsof -ti:8081 | xargs kill -9 2>/dev/null
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Task Service stopped${NC}"
else
    echo -e "${RED}✗ Task Service was not running${NC}"
fi

echo ""
echo "Stopping User Service (Port 8082)..."
lsof -ti:8082 | xargs kill -9 2>/dev/null
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ User Service stopped${NC}"
else
    echo -e "${RED}✗ User Service was not running${NC}"
fi

echo ""
echo "Stopping Frontend (Port 3000)..."
lsof -ti:3000 | xargs kill -9 2>/dev/null
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Frontend stopped${NC}"
else
    echo -e "${RED}✗ Frontend was not running${NC}"
fi

echo ""
echo -e "${GREEN}=========================================="
echo "✅ All services stopped"
echo "==========================================${NC}"
echo ""
