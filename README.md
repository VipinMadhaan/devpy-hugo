# devpy-hugo

## Overview

This project is a portfolio and blog website built using Hugo, a fast and flexible static site generator. It has been migrated from an existing Nuxt.js application while maintaining all content types, custom functionalities, and SEO optimizations. The site is styled using Tailwind CSS, providing a modern and responsive design.

## Project Structure

The project is organized into several key directories and files:

- **archetypes/**: Contains templates for different content types.
  - `blog.md`: Archetype for blog posts.
  - `projects.md`: Archetype for projects.
  - `default.md`: Default archetype for other content types.

- **assets/**: Contains CSS and JavaScript files.
  - **css/**: Main styles and component-specific styles.
  - **js/**: JavaScript for interactivity.

- **content/**: Contains the content for the site.
  - **blog/**: Blog posts and index.
  - **projects/**: Projects and index.
  - `about.md`: About page content.
  - `_index.md`: Homepage content.

- **data/**: Contains YAML files for structured data.
  - `authors.yml`: Author information.
  - `testimonials.yml`: Testimonials data.
  - `profile.yml`: Profile information.
  - `services.yml`: Services offered.
  - `techstack.yml`: Technology stack information.

- **layouts/**: Contains HTML templates for the site.
  - **_default/**: Base layouts for all pages.
  - **blog/**: Layouts specific to blog posts.
  - **partials/**: Reusable components like header, footer, and SEO.

- **static/**: Contains static files like images and favicon.

- **themes/**: Contains the custom Hugo theme.
  - `devpy-theme/`: Custom theme layouts and assets.

- **Configuration Files**:
  - `hugo.toml`: Main configuration for the Hugo site.
  - `package.json`: NPM configuration for dependencies and scripts.
  - `tailwind.config.js`: Tailwind CSS configuration.
  - `postcss.config.js`: PostCSS configuration.

## Setup Instructions

1. **Install Hugo**: Ensure you have Hugo installed on your machine. You can download it from [Hugo's official website](https://gohugo.io/getting-started/installation/).

2. **Install Dependencies**: Navigate to the project directory and run:
   ```
   npm install
   ```

3. **Build the Project**: To build the project, run:
   ```
   hugo
   ```

4. **Run the Development Server**: To start the development server, run:
   ```
   hugo server
   ```

5. **Tailwind CSS**: The project uses Tailwind CSS for styling. Ensure you have the necessary build tools set up to compile Tailwind styles.

## Documentation for Content Editors

- **Creating Blog Posts**: Use the `blog.md` archetype to create new blog posts. Include front matter fields like `title`, `date`, and `tags`.

- **Adding Projects**: Use the `projects.md` archetype for new projects, specifying `title`, `description`, and `technologies`.

- **Editing Content**: Content files are located in the `content/` directory. Edit the Markdown files directly to update the site content.

## Documentation for Developers

- **Custom Theme Development**: The custom theme is located in `themes/devpy-theme/`. You can modify layouts and styles as needed.

- **SEO Optimization**: SEO-related configurations are handled in the `layouts/partials/seo.html` file. Ensure to update meta tags and structured data as necessary.

- **Adding New Features**: Follow the existing structure and conventions to add new features or content types. Ensure to maintain the SEO and content-driven approach.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.