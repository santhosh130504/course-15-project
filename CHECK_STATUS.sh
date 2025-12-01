#!/bin/bash

echo "=========================================="
echo "📊 Checking Application Status"
echo "=========================================="
echo ""

GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

# Check each service
echo "Service Status:"
echo ""

if lsof -ti:8081 > /dev/null 2>&1; then
    echo -e "  ${GREEN}✓${NC} Task Service (Port 8081) - RUNNING"
else
    echo -e "  ${RED}✗${NC} Task Service (Port 8081) - STOPPED"
fi

if lsof -ti:8082 > /dev/null 2>&1; then
    echo -e "  ${GREEN}✓${NC} User Service (Port 8082) - RUNNING"
else
    echo -e "  ${RED}✗${NC} User Service (Port 8082) - STOPPED"
fi

if lsof -ti:3000 > /dev/null 2>&1; then
    echo -e "  ${GREEN}✓${NC} Frontend (Port 3000) - RUNNING"
else
    echo -e "  ${RED}✗${NC} Frontend (Port 3000) - STOPPED"
fi

echo ""

# Check if all services are running
if lsof -ti:8081 > /dev/null 2>&1 && lsof -ti:8082 > /dev/null 2>&1 && lsof -ti:3000 > /dev/null 2>&1; then
    echo -e "${GREEN}=========================================="
    echo "✅ ALL SERVICES RUNNING"
    echo "==========================================${NC}"
    echo ""
    echo "Open browser: http://localhost:3000"
else
    echo -e "${RED}=========================================="
    echo "⚠️  SOME SERVICES NOT RUNNING"
    echo "==========================================${NC}"
    echo ""
    echo "To start all services, run:"
    echo "  ./START_APP.sh"
fi

echo ""
