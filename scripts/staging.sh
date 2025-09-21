#!/bin/bash

# Hugo Staging Build Script
# Usage: ./scripts/staging.sh

echo "🔧 Building for staging environment..."

# Set staging environment
export HUGO_ENV=staging

# Clean previous builds
rm -rf public/

# Build with staging config
hugo \
  --environment staging \
  --buildDrafts \
  --buildFuture \
  --minify \
  --gc \
  --verbose

echo "✅ Staging build completed in ./public/"
echo "📦 Ready for deployment to staging environment"