# Multilingual Portfolio & Blog

A modern, multilingual (Finnish, Swedish, English) personal portfolio and blog
built with Astro, Tailwind CSS, and designed for accessibility. Features Flickr
integration for image management and is optimized for Netlify deployment.

## 🚀 Features

- **Multilingual Support**: Full internationalization with Finnish, Swedish, and
  English
- **Accessibility First**: WCAG 2.1 AA compliant with screen reader support
- **Modern Tech Stack**: Astro + TypeScript + Modern CSS with PostCSS
- **Modern CSS System**: Custom properties, nesting, and PostCSS plugins
- **Flickr Integration**: Custom component for seamless photo gallery
  integration
- **Responsive Design**: Mobile-first, works on all devices
- **Dark Mode**: Automatic dark/light theme support
- **SEO Optimized**: Meta tags, Open Graph, and structured data
- **Fast Performance**: Static site generation with minimal JavaScript
- **Netlify Ready**: Pre-configured for Netlify deployment

## 🛠 Tech Stack

- **Framework**: [Astro](https://astro.build/)
- **Styling**: [PostCSS](https://postcss.org/) with modern CSS features
- **Language**: TypeScript
- **Package Manager**: PNPM
- **Deployment**: Netlify
  [![Netlify Status](https://api.netlify.com/api/v1/badges/269ec2af-b6fa-47cc-b869-459d37eb0b7e/deploy-status)](https://app.netlify.com/projects/tlxo-fi-blog/deploys)
- **Image Repository**: Flickr

## 📁 Project Structure

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── FlickrImage.astro       # Flickr image integration component
│   ├── i18n/
│   │   ├── ui.ts                   # Translation strings
│   │   └── utils.ts                # i18n utility functions
│   ├── layouts/
│   │   └── Layout.astro            # Main layout with navigation
│   ├── pages/
│   │   ├── index.astro             # English homepage
│   │   ├── fi/
│   │   │   └── index.astro         # Finnish homepage
│   │   └── sv/
│   │       └── index.astro         # Swedish homepage
│   └── styles/
│       └── global.css              # Global Tailwind styles
├── astro.config.mjs                # Astro configuration
├── netlify.toml                    # Netlify deployment config
├── package.json
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PNPM package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd tlxo-fi-portfolio
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start development server**

   ```bash
   pnpm dev
   ```

4. **Open in browser** Navigate to `http://localhost:4321`

### Building for Production

```bash
pnpm build
```

The built site will be in the `dist/` directory.

## 🌍 Internationalization

The site supports three languages:

- **English** (default): `/`
- **Finnish**: `/fi/`
- **Swedish**: `/sv/`

### Adding Translations

1. Edit `src/i18n/ui.ts` to add new translation keys
2. Update the language switcher in `src/layouts/Layout.astro`
3. Create localized pages in the appropriate language directories

### Adding New Languages

1. Add the new locale to `astro.config.mjs` in the `i18n.locales` array
2. Add translations to `src/i18n/ui.ts`
3. Create page directories for the new language (e.g., `/de/` for German)

## 📸 Flickr Integration

The `FlickrImage` component provides seamless integration with Flickr:

```astro
---
import FlickrImage from '../components/FlickrImage.astro';
---

<FlickrImage
  photoId="your-photo-id"
  secret="your-photo-secret"
  server="your-server-id"
  title="Photo title"
  alt="Alternative text"
  size="m"
  className="custom-class"
/>
```

### Getting Flickr Photo Information

1. Go to your Flickr photo page
2. Right-click and "View Page Source"
3. Search for `photo_secret` and `server` in the source
4. The photo ID is in the URL: `flickr.com/photos/user/PHOTO_ID`

## ♿ Accessibility Features

- Semantic HTML structure
- Skip navigation link
- Proper heading hierarchy
- Focus management
- Screen reader friendly
- High contrast support
- Keyboard navigation
- ARIA labels and descriptions

## 🎨 Customization

## 🎨 Customization

### Modern CSS System

This project uses a modern CSS architecture with:

- **CSS Custom Properties** - Design tokens for colors, spacing, typography
- **PostCSS** - Future CSS features available today
- **CSS Nesting** - Sass-like nesting without Sass
- **Custom Media Queries** - Reusable breakpoint definitions
- **Utility Classes** - Semantic utility classes for common patterns

#### Design Tokens Available:

```css
/* Colors */
--color-primary: #3b82f6;
--color-text: #1f2937;
--color-background: #ffffff;

/* Spacing */
--space-xs: 0.25rem;
--space-md: 1rem;
--space-xl: 2rem;

/* Typography */
--font-size-base: 1rem;
--font-weight-bold: 700;
```

#### Utility Classes:

- `.container` - Max-width container with responsive padding
- `.btn` / `.btn--primary` / `.btn--secondary` - Button styles
- `.card` - Card component with shadow and hover effects
- `.grid` / `.grid--2` / `.grid--3` - Responsive grid layouts
- `.text--center` / `.text--large` / `.text--muted` - Typography utilities

### Styling

- Edit `src/styles/global.css` for design tokens and global styles
- Use CSS custom properties for consistent theming
- Follow the established naming conventions for new utility classes

### Layout

- Edit `src/layouts/Layout.astro` for site-wide changes
- Modify navigation, header, and footer
- Update meta tags and SEO information

## 🚀 Deployment

### Netlify (Recommended)

1. **Connect repository to Netlify**
2. **Configure build settings**:
   - Build command: `pnpm build`
   - Publish directory: `dist`
   - Node version: `18`

3. **Environment variables** (if needed):
   - Add any required environment variables in Netlify dashboard

The `netlify.toml` file is already configured for optimal deployment.

### Other Platforms

For other platforms, use:

- Build command: `pnpm build`
- Output directory: `dist`
- Node.js version: 18+

## 📝 Commands

| Command             | Action                                           |
| :------------------ | :----------------------------------------------- |
| `pnpm install`      | Install dependencies                             |
| `pnpm dev`          | Start local dev server at `localhost:4321`       |
| `pnpm build`        | Build production site to `./dist/`               |
| `pnpm preview`      | Preview build locally, before deploying          |
| `pnpm format`       | Format all files with Prettier                   |
| `pnpm format:check` | Check if files are formatted correctly           |
| `pnpm astro ...`    | Run CLI commands like `astro add`, `astro check` |
| `pnpm astro --help` | Get help using the Astro CLI                     |

## 🎨 Code Formatting

This project uses [Prettier](https://prettier.io/) for consistent code
formatting with the following features:

- **Automatic formatting** for Astro, TypeScript, JavaScript, CSS, and Markdown
  files
- **Astro plugin support** for proper `.astro` file formatting
- **VS Code integration** with format-on-save enabled
- **Customized settings** optimized for multilingual content

### Prettier Commands:

- `pnpm format` - Format all files
- `pnpm format:check` - Check formatting without changing files
- Files are automatically formatted on save in VS Code

### Configuration:

- `.prettierrc.json` - Prettier configuration
- `.prettierignore` - Files to exclude from formatting
- `.vscode/settings.json` - VS Code integration settings

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test accessibility with screen readers
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Links

- [Astro Documentation](https://docs.astro.build)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Flickr API Documentation](https://www.flickr.com/services/api/)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

Built with ❤️ using Astro and Tailwind CSS
