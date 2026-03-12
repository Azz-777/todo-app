# React + Vite Todo App

A modern React application built with Vite, providing a lightning-fast development experience with Hot Module Replacement (HMR) and optimized production builds.

## Quick Start

1. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

2. **Build for Production**
   ```bash
   npm run build
   ```

3. **Preview Production Build**
   ```bash
   npm run preview
   ```

4. **Check Code Quality**
   ```bash
   npm run lint
   ```

## Project Structure

```
src/
  ├── App.jsx          - Main React component
  ├── App.css          - Component styles
  ├── main.jsx         - Application entry point
  ├── index.css        - Global styles
  └── assets/          - Static assets
public/               - Static files served as-is
index.html           - HTML template
vite.config.js       - Vite configuration
package.json         - Project dependencies
.eslintrc.cjs        - ESLint configuration
```

## Features

- ⚡ **Vite 7.3.1** - Next-generation frontend build tool
- ⚛️ **React 18** - Modern React with hooks
- 🔥 **Hot Module Replacement (HMR)** - Instant updates during development
- 🎯 **ESLint** - Code quality checking
- 📦 **Optimized Builds** - Tree-shaking and minification

## Development

- Edit files in the `src/` folder
- Changes automatically refresh in the browser
- Production builds are optimized and minified

## Build Configuration

Vite is configured with:
- React plugin for JSX support
- ESLint rules for code consistency
- Fast Refresh for interactive development

## Learn More

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)
