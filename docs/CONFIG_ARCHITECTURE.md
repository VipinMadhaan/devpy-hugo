# Config-Based Hugo Architecture

This Hugo site follows a professional, config-based architecture that enables environment-specific builds, feature toggles, and maintainable configuration management.

## 📁 Directory Structure

```
config/
├── _default/           # Base configuration (used by all environments)
│   ├── config.yaml     # Main Hugo settings
│   ├── params.yaml     # Site parameters & content data
│   ├── author.yaml     # Author information
│   ├── menu.yaml       # Navigation menus
│   ├── markup.yaml     # Content processing settings
│   ├── security.yaml   # Security & privacy settings
│   └── performance.yaml # Performance & optimization settings
├── development/        # Development environment overrides
│   ├── config.yaml     # Dev-specific Hugo settings
│   └── params.yaml     # Dev-specific parameters
├── staging/           # Staging environment overrides
│   ├── config.yaml     # Staging-specific Hugo settings
│   └── params.yaml     # Staging-specific parameters
└── production/        # Production environment overrides
    ├── config.yaml     # Production-specific Hugo settings
    └── params.yaml     # Production-specific parameters
```

## 🔧 Configuration Files

### Core Configuration (`config/_default/`)

#### `config.yaml`
Main Hugo configuration including:
- Base URL and site settings
- Taxonomies and content organization
- Build and output settings
- Module configuration
- Permalink patterns

#### `params.yaml`
Site parameters and all content data:
- **Feature toggles** - Enable/disable site features
- **Services** - Service offerings and pricing
- **Projects** - Portfolio projects and case studies
- **Testimonials** - Client testimonials and reviews
- **FAQs** - Frequently asked questions
- **Professional Journey** - Experience, education, certifications
- **Tech Stack** - Technologies and skills
- **Authors** - Multi-author support data
- **Case Studies** - Detailed project case studies

#### `author.yaml`
Primary author information:
- Personal details and bio
- Social media links
- Professional information
- Contact details

#### `menu.yaml`
Navigation configuration:
- Main navigation menu
- Footer menu
- Social links menu
- Quick actions menu

#### `markup.yaml`
Content processing settings:
- Markdown rendering (Goldmark)
- Syntax highlighting
- Table of contents generation
- Code block configuration

#### `security.yaml`
Security and privacy settings:
- Content Security Policy (CSP)
- HTTP security headers
- Privacy controls
- GDPR compliance settings

#### `performance.yaml`
Performance optimization settings:
- Image processing and optimization
- Asset bundling and minification
- Caching configuration
- Build performance tuning

## 🌍 Environment-Specific Configuration

### Development Environment
- **Purpose**: Local development with optimal DX
- **Features**: Fast rebuilds, debug mode, no minification
- **URL**: `http://localhost:1313`
- **Build**: `hugo server --environment development`

### Staging Environment  
- **Purpose**: Production-like testing environment
- **Features**: Minification enabled, test analytics
- **URL**: `https://staging.your-domain.com`
- **Build**: `hugo --environment staging`

### Production Environment
- **Purpose**: Live production deployment
- **Features**: Full optimization, analytics, security
- **URL**: `https://your-production-domain.com`
- **Build**: `hugo --environment production`

## 🎛️ Feature Toggles

Enable/disable features via `params.yaml`:

```yaml
features:
  # Content features
  blog: true
  projects: true
  services: true
  testimonials: true
  
  # Interactive features
  comments: false
  newsletter: false
  search: true
  darkMode: true
  
  # Analytics and tracking
  analytics: false
  monitoring: false
  
  # Development features
  debugMode: false
```

## 🚀 Build Scripts

Use the provided build scripts for different environments:

```bash
# Development server
./scripts/dev.sh

# Staging build
./scripts/staging.sh

# Production build
./scripts/production.sh
```

## 📊 Benefits

### 1. **Environment Separation**
- Different configurations for dev/staging/production
- Environment-specific feature toggles
- Secure production builds

### 2. **Maintainability**
- Centralized configuration management
- Clear separation of concerns
- Version-controlled settings

### 3. **Performance**
- Environment-specific optimization
- Configurable caching strategies
- Asset optimization pipelines

### 4. **Security**
- CSP and security headers
- Privacy-focused defaults
- Environment-specific security settings

### 5. **Developer Experience**
- Fast development builds
- Debug information in development
- Easy environment switching

## 🔄 Migration from Data Files

All data previously in `data/` directory has been migrated to `config/_default/params.yaml`:

- `data/services.yml` → `params.services`
- `data/projects.yml` → `params.projects`
- `data/testimonials.yml` → `params.testimonials`
- `data/faqs.yml` → `params.faqs`
- `data/profile.yml` → `author.yaml`
- `data/professional-journey.yml` → `params.professionalJourney`
- `data/tech-stack.yml` → `params.techStack`
- `data/authors.yml` → `params.authors`
- `data/case-studies.yml` → `params.caseStudies`

## 🎯 Template Usage

Access configuration data in templates:

```go-html-template
{{ .Site.Author }}                    <!-- Author information -->
{{ .Site.Params.services }}           <!-- Services data -->
{{ .Site.Params.projects.items }}     <!-- Projects list -->
{{ .Site.Params.testimonials }}       <!-- Testimonials -->
{{ .Site.Params.features.darkMode }}  <!-- Feature toggles -->
```

## 🚀 Deployment

### Environment Variables
Set the appropriate environment when building:

```bash
export HUGO_ENV=production
hugo --environment production
```

### CI/CD Integration
Example GitHub Actions workflow:

```yaml
- name: Build Hugo
  run: |
    export HUGO_ENV=${{ github.ref == 'refs/heads/main' && 'production' || 'staging' }}
    hugo --environment $HUGO_ENV --minify
```

This config-based architecture provides a professional, scalable foundation for Hugo sites with proper separation of concerns and environment management.