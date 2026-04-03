#!/bin/bash

# AutoMarket - Quick Commands Guide

## 🚀 Development

# Start development server
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Lint code
npm run lint

## 📱 Access URLs

# English
curl http://localhost:3000/en

# Русский
curl http://localhost:3000/ru

# Հայերեն
curl http://localhost:3000/hy

# API Endpoints
curl http://localhost:3000/api/cars
curl http://localhost:3000/api/listings
curl http://localhost:3000/api/messages

## 📊 Project Statistics

echo "=== AutoMarket Project Stats ==="
echo ""
echo "Total TypeScript/React files:"
find app src -type f \( -name "*.tsx" -o -name "*.ts" \) | wc -l

echo ""
echo "Total lines of code:"
find app src -type f \( -name "*.tsx" -o -name "*.ts" \) -exec wc -l {} + | tail -1

echo ""
echo "Total components:"
find src/components -name "*.tsx" | wc -l

echo ""
echo "Total pages:"
find app/\[locale\] -name "page.tsx" | wc -l

echo ""
echo "Total API routes:"
find app/api -name "route.ts" | wc -l

echo ""
echo "Package dependencies:"
cat package.json | grep -A 20 '"dependencies"'

## 📚 Documentation

# View README
cat README.md | head -50

# View Project Summary
cat PROJECT_SUMMARY.md | head -100

# View Developer Guide
cat DEVELOPER_GUIDE.md | head -100

# View Deployment Guide
cat DEPLOYMENT.md | head -100

## 🧹 Cleanup

# Remove build
rm -rf .next

# Remove node_modules (if needed)
rm -rf node_modules
npm install

## 📦 Deployment

# Vercel deployment
vercel --prod

# Docker build
docker build -t automarket .
docker run -p 3000:3000 automarket

## 🔍 Debugging

# View recently viewed cars (localStorage)
node -e "console.log(JSON.parse('$(cat <(jq -r '.recentlyViewed' <<< $'{}'))'))"

# Check environment
node -e "console.log('Node:', process.version)"
npm -v
npx next --version
