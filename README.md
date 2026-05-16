# Markdown Glow Viewer

A React-based markdown viewer with a beautiful dark and glowing theme.

## Quick Start (No Install Needed)

Simply open `index.html` in your browser.

### Adding Your Own Files

1. Put your `.md` files in the `public/files/` folder
2. Type the filename in the input box and click "Load"
3. Or click "Browse Files" to upload

## Development Setup

If you want to run with npm:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Project Structure

```
markdown-glow-viewer/
├── index.html          # Open this file in browser
├── public/
│   └── files/          # Put your .md files here
├── src/
│   ├── App.jsx         # Main React component
│   ├── App.css         # Styles
│   └── main.jsx        # Entry point
├── package.json        # npm dependencies
└── vite.config.js      # Vite configuration
```