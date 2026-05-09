# qiankun-demo

A micro-frontend demo project based on qiankun, with the main application built using Vue 3 and child applications built using React.

## Project Overview

This project is a micro-frontend architecture demonstration using the [qiankun](https://qiankun.umijs.org/) framework. The main application (container) is built with Vue 3 + Vite, while the child application is built with React + Vite, showcasing how to load and manage multiple child applications within the main application.

## Project Structure

```
qiankun-demo/
├── main-app/          # Main application (Vue 3 container)
│   └── src/
│       ├── views/
│       │   └── ReactApp.vue   # View for loading the React child application
│       └── ...
└── app-react/         # Child application (React micro-app)
    └── src/
        └── ...
```

## Technology Stack

- **Main Application**: Vue 3 + Vite
- **Child Application**: React + Vite
- **Micro-frontend Framework**: qiankun

## Quick Start

### Install Dependencies

```bash
# Install main application dependencies
cd main-app
npm install
# Or use pnpm
pnpm install

# Install child application dependencies
cd ../app-react
npm install
# Or use pnpm
pnpm install
```

### Start the Applications

1. Start the child application (React):
   ```bash
   cd app-react
   npm run dev
   ```
   The child application runs by default at `http://localhost:5174`

2. Start the main application (Vue):
   ```bash
   cd main-app
   npm run dev
   ```
   The main application runs by default at `http://localhost:5173`

### Access the Application

After starting both applications, visit the main application at `http://localhost:5173` and click on "React Child Application" in the navigation bar to load the React child application.

## Main Application Configuration

The main application loads the React child application via the `loadMicroApp` method provided by qiankun in the `ReactApp.vue` component. The child application must export lifecycle hooks for the main application to invoke.

## Child Application Export Configuration

The React child application must export the following lifecycle hooks to be compatible with qiankun:

```javascript
// The child application must export lifecycle hooks
let root
function render(props) {
  // Render the application
}
export async function bootstrap() {}
export async function mount(props) {
  render(props)
}
export async function unmount() {}
```

## License

MIT License