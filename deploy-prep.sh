#!/bin/bash
# zVote Deployment Script

echo "🚀 zVote Deployment Preparation"
echo "================================"

# Step 1: Navigate to repository
cd "c:\Users\Brijesh yadav\zVote-project"
echo "✅ Step 1: In zVote-project directory"

# Step 2: Verify structure
echo "📁 Step 2: Verifying structure..."
ls -la

# Step 3: Install dependencies
echo "📦 Step 3: Installing dependencies..."
cd frontend
npm install

# Step 4: Test build
echo "🔨 Step 4: Building production bundle..."
npm run build

# Step 5: Git commit
echo "📝 Step 5: Committing to git..."
cd ..
git add .
git commit -m "Complete production-ready zVote implementation with React Router, wallet integration, and full UI"
git push origin main

echo "✅ All steps complete! Ready to deploy."
