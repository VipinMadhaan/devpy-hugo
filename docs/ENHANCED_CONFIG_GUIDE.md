# Enhanced Configuration Features Guide

This document outlines the advanced configuration features added to the Hugo site, including theme customization, feature toggles, content management, multi-language support, and PWA capabilities.

## 📋 Table of Contents

1. [Theme & Branding Configuration](#theme--branding-configuration)
2. [Advanced Feature Toggles](#advanced-feature-toggles)
3. [Content Management Settings](#content-management-settings)
4. [Multi-Language Support](#multi-language-support)
5. [Deployment & Build Configuration](#deployment--build-configuration)
6. [PWA (Progressive Web App) Features](#pwa-progressive-web-app-features)
7. [Usage Examples](#usage-examples)

## 🎨 Theme & Branding Configuration

### Brand Identity

Configure your site's brand identity in `params.yaml`:

```yaml
brand:
  name: "Your Brand Name"
  tagline: "Your Tagline"
  description: "Brand description"
  logo:
    light: "/img/brand/logo-light.svg"
    dark: "/img/brand/logo-dark.svg"
    favicon: "/favicon.png"
    width: "180"
    height: "40"
```

### Color Palette

Define a comprehensive color system:

```yaml
colors:
  primary:
    500: "#3b82f6"  # Main primary color
    # ... other shades
  secondary:
    500: "#64748b"  # Main secondary color
  accent:
    success: "#10b981"
    warning: "#f59e0b"
    error: "#ef4444"
```

### Typography

Configure fonts and typography:

```yaml
typography:
  fonts:
    sans: ["Inter", "system-ui", "sans-serif"]
    serif: ["Georgia", "Times", "serif"]
    mono: ["JetBrains Mono", "monospace"]
  weights:
    regular: 400
    medium: 500
    bold: 700
```

### Layout Options

Customize layout settings:

```yaml
layout:
  container:
    maxWidth: "1280px"
  sidebar:
    enabled: true
    position: "right"
    width: "320px"
  header:
    sticky: true
    height: "4rem"
```

## 🎛️ Advanced Feature Toggles

### Content Section Toggles

Enable/disable entire sections:

```yaml
features:
  sections:
    blog: true
    projects: true
    services: true
    testimonials: true
```

### Blog Features

Configure blog-specific features:

```yaml
features:
  blog:
    enabled: true
    showReadingTime: true
    showAuthor: true
    relatedPosts: true
    comments: false
```

### Social Media Toggles

Control social media integration:

```yaml
features:
  socialMedia:
    enabled: true
    showInHeader: true
    showShareButtons: true
    platforms:
      github: true
      linkedin: true
      twitter: true
```

### Analytics & SEO Toggles

Configure tracking and SEO:

```yaml
features:
  analytics:
    enabled: false
    googleAnalytics: false
    plausible: false
  seo:
    enabled: true
    openGraph: true
    twitterCards: true
    jsonLd: true
```

## 📝 Content Management Settings

### Post Configuration

Configure post display and behavior:

```yaml
content:
  excerpt:
    length: 160
    showOnHomepage: true
  featuredImage:
    required: false
    defaultImage: "/img/defaults/post-default.jpg"
  readingTime:
    enabled: true
    wordsPerMinute: 200
```

### Pagination Settings

Configure pagination behavior:

```yaml
pagination:
  homepage:
    postsPerPage: 6
  archive:
    postsPerPage: 12
  style: "numeric"
  showFirstLast: true
```

### Sidebar Configuration

Configure sidebar widgets:

```yaml
sidebar:
  enabled: true
  position: "right"
  widgets:
    recentPosts:
      enabled: true
      count: 5
    categories:
      enabled: true
      showCount: true
    tags:
      enabled: true
      style: "cloud"
```

### Comment System

Configure comment providers:

```yaml
comments:
  provider: "giscus"  # disqus, giscus, utterances, none
  giscus:
    repo: "username/repo"
    repoId: "R_kgDOH..."
    category: "General"
```

## 🌍 Multi-Language Support

### Language Configuration

Define supported languages in `config/_default/languages.yaml`:

```yaml
languages:
  en:
    languageName: "English"
    languageCode: "en"
    weight: 1
    title: "Site Title"
  de:
    languageName: "Deutsch" 
    languageCode: "de"
    weight: 2
    title: "Site Titel"
```

### Translation Files

Create translation files in `i18n/` directory:

- `i18n/en.yaml` - English translations
- `i18n/de.yaml` - German translations  
- `i18n/es.yaml` - Spanish translations

### Usage in Templates

Use translations in templates:

```go-html-template
{{ i18n "readMore" }}
{{ i18n "readingTime" . }}
```

### Content Structure

Organize content for multiple languages:

```
content/
├── _index.md           # English (default)
├── about.md
├── de/
│   ├── _index.md       # German
│   └── about.md
└── es/
    ├── _index.md       # Spanish
    └── about.md
```

## 🚀 Deployment & Build Configuration

### Build Settings

Configure build optimization:

```yaml
build:
  hugo:
    version: "0.139.0"
    extended: true
  assets:
    css:
      minify: true
      autoprefixer: true
    js:
      minify: true
      target: "es2018"
  optimization:
    minifyHTML: true
    removeUnusedCSS: true
```

### Deployment Targets

Configure deployment platforms:

```yaml
deployment:
  targets:
    netlify:
      enabled: true
      siteId: "your-site-id"
      buildCommand: "hugo --minify"
    github:
      enabled: false
      branch: "gh-pages"
```

### Environment-Specific Builds

Use different configs per environment:

```bash
# Development
hugo server --environment development

# Staging  
hugo --environment staging --minify

# Production
hugo --environment production --minify
```

## 📱 PWA (Progressive Web App) Features

### PWA Configuration

Enable PWA features:

```yaml
pwa:
  enabled: true
  manifest:
    name: "Your App Name"
    shortName: "App"
    display: "standalone"
    themeColor: "#3b82f6"
```

### App Manifest

The site includes a comprehensive `manifest.json` with:

- App metadata (name, description, colors)
- Icon definitions (72px to 512px)
- Shortcuts for quick actions
- Screenshots for app stores

### Service Worker

Configure caching strategies:

```yaml
pwa:
  serviceWorker:
    enabled: true
    caching:
      static:
        strategy: "CacheFirst"
        maxAge: 86400
      dynamic:
        strategy: "NetworkFirst" 
        maxAge: 3600
```

### Offline Support

Enable offline functionality:

```yaml
pwa:
  offline:
    enabled: true
    fallbackPage: "/offline/"
```

## 🔧 Usage Examples

### Template Usage

Access configuration in templates:

```go-html-template
<!-- Brand settings -->
{{ .Site.Params.brand.name }}
{{ .Site.Params.brand.logo.light }}

<!-- Feature toggles -->
{{ if .Site.Params.features.sections.blog }}
  <!-- Show blog section -->
{{ end }}

<!-- Color palette -->
<div style="background-color: {{ .Site.Params.colors.primary.500 }}">

<!-- Typography -->
<h1 style="font-family: {{ delimit .Site.Params.typography.fonts.sans "," }}">
```

### Environment-Specific Features

Override settings per environment:

```yaml
# config/production/params.yaml
features:
  analytics:
    enabled: true
    googleAnalytics: "G-XXXXXXXXXX"
  performance:
    minification: true

# config/development/params.yaml  
features:
  analytics:
    enabled: false
  development:
    debugMode: true
```

### Build Scripts

Use the enhanced build scripts:

```bash
# Development with all debug features
./scripts/dev.sh

# Staging build with analytics disabled
HUGO_ENV=staging ./scripts/staging.sh

# Production build with full optimization
HUGO_ENV=production ./scripts/production.sh
```

## 🎯 Best Practices

### 1. Feature Toggle Strategy

- Use feature toggles to gradually roll out new features
- Keep features disabled by default in development
- Enable analytics and optimization only in production

### 2. Multi-Language Content

- Always provide fallback content for missing translations
- Use consistent translation keys across languages
- Test all language variants before deployment

### 3. Performance Optimization

- Enable image optimization and lazy loading
- Use appropriate caching strategies for different content types
- Monitor performance budgets and Core Web Vitals

### 4. PWA Implementation

- Provide meaningful app shortcuts for key actions
- Design offline pages that match your brand
- Test PWA features on mobile devices

This enhanced configuration system provides enterprise-level flexibility while maintaining ease of use for developers and content creators.