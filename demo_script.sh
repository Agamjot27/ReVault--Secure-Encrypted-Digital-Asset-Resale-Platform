#!/bin/bash

echo "🔐 ReVault Demo Script - Step by Step"
echo "===================================="

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}Step 1: Check if servers are running${NC}"
echo "Frontend: http://localhost:5174"
echo "Backend:  http://localhost:8000"
echo ""

# Test backend
if curl -s http://localhost:8000/api/health > /dev/null; then
    echo -e "${GREEN}✅ Backend is running${NC}"
else
    echo -e "${RED}❌ Backend not responding - restart it${NC}"
    echo "cd revault-backend && source venv/bin/activate && python main.py"
fi

# Test frontend
if curl -s -I http://localhost:5174 | head -1 | grep -q "200"; then
    echo -e "${GREEN}✅ Frontend is running${NC}"
else
    echo -e "${RED}❌ Frontend not responding - restart it${NC}"
    echo "cd revault-frontend && npm run dev"
fi

echo ""
echo -e "${BLUE}Step 2: Get Admin Token${NC}"
ADMIN_RESPONSE=$(curl -s -X POST http://localhost:8000/api/auth/admin/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"secure_admin_password_2024"}')

ADMIN_TOKEN=$(echo $ADMIN_RESPONSE | grep -o '"access_token":"[^"]*"' | cut -d'"' -f4)

if [ ! -z "$ADMIN_TOKEN" ]; then
    echo -e "${GREEN}✅ Admin token obtained${NC}"
    echo "Token: ${ADMIN_TOKEN:0:50}..."
else
    echo -e "${RED}❌ Failed to get admin token${NC}"
    echo "Response: $ADMIN_RESPONSE"
fi

echo ""
echo -e "${BLUE}Step 3: View Encrypted Assets (Admin)${NC}"
ASSETS_RESPONSE=$(curl -s -H "Authorization: Bearer $ADMIN_TOKEN" http://localhost:8000/api/admin/assets)

if echo $ASSETS_RESPONSE | grep -q "encrypted_data"; then
    echo -e "${GREEN}✅ Can view encrypted assets${NC}"
    echo "Sample encrypted data structure:"
    echo $ASSETS_RESPONSE | jq '.[] | {title, encrypted_data: .encrypted_data.ciphertext | length} ' 2>/dev/null || echo "Raw response available"
else
    echo -e "${RED}❌ Cannot view encrypted assets${NC}"
    echo "Response: $ASSETS_RESPONSE"
fi

echo ""
echo -e "${BLUE}Step 4: List an Asset (Frontend)${NC}"
echo "1. Open: http://localhost:5174"
echo "2. Click: 'List Asset' in navigation"
echo "3. Fill form:"
echo "   - Title: 'Gaming Account: Fortnite Pro'"
echo "   - Category: Gaming Accounts"
echo "   - Price: $150"
echo "   - Username: demogamer123"
echo "   - Password: securepass2024"
echo "   - Email: demo@example.com"
echo "4. Click: 'List Asset Securely'"

echo ""
echo -e "${YELLOW}After listing an asset:${NC}"
echo -e "${BLUE}Step 5: Decrypt Asset (Admin)${NC}"
echo "Run this command to decrypt an asset:"
echo "curl -H \"Authorization: Bearer $ADMIN_TOKEN\" http://localhost:8000/api/admin/assets/ASSET_ID/decrypt"
echo "Replace ASSET_ID with the actual asset ID from the assets list"

echo ""
echo -e "${GREEN}Demo Complete! 🔐✨${NC}"
echo ""
echo -e "${YELLOW}Key Demo Points:${NC}"
echo "1. ✅ Assets are AES-256 encrypted before storage"
echo "2. ✅ Admin can view raw encrypted data"
echo "3. ✅ Admin can decrypt to see original credentials"
echo "4. ✅ Buyers receive decrypted data upon purchase"
echo "5. ✅ All operations are logged with blockchain"
