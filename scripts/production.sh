#!/bin/bash

# Hugo Production Build Script
# Usage: ./scripts/production.sh

echo "🏭 Building for production environment..."

# Set production environment
export HUGO_ENV=production

# Clean previous builds
rm -rf public/

# Build with production config
hugo \
  --environment production \
  --minify \
  --gc \
  --verbose \
  --cleanDestinationDir

# Optimize images (if you have imagemin installed)
# npm run optimize:images

echo "✅ Production build completed in ./public/"
echo "🚀 Ready for production deployment"
echo "📊 Build statistics:"
du -sh public/
find public -name "*.html" | wc -l | sed 's/^/   HTML files: /'
find public -name "*.css" | wc -l | sed 's/^/   CSS files: /'  
find public -name "*.js" | wc -l | sed 's/^/   JS files: /'