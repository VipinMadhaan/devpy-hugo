#!/bin/bash

# Hugo Development Build Script
# Usage: ./scripts/dev.sh

echo "🚀 Starting Hugo development server..."

# Set development environment
export HUGO_ENV=development

# Start Hugo server with development config
hugo server \
  --environment development \
  --buildDrafts \
  --buildFuture \
  --buildExpired \
  --disableFastRender \
  --navigateToChanged \
  --templateMetrics \
  --templateMetricsHints \
  --verbose \
  --port 1313

echo "✅ Development server stopped"