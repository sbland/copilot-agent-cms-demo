#!/bin/bash

echo "🚀 Building News CMS for Netlify deployment..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building the project..."
npm run build

echo "✅ Build complete! Your app is ready for Netlify deployment."
echo ""
echo "📁 Build output is in the 'out' directory"
echo "🌐 Netlify Functions are in the 'netlify/functions' directory"
echo ""
echo "Next steps:"
echo "1. Push your code to GitHub"
echo "2. Connect your GitHub repo to Netlify"
echo "3. Netlify will automatically deploy using the netlify.toml configuration"
echo ""
echo "Or for manual deployment:"
echo "1. Go to https://netlify.com"
echo "2. Drag and drop the 'out' folder"
