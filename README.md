# Microfrontend Single-SPA

This project demonstrates a microfrontend architecture using single-spa with two applications:
- **dashboard**: A React microfrontend application
- **host**: The host application that orchestrates the microfrontends

## Prerequisites

- Node.js (v18 or higher recommended)
- pnpm (v10.18.3 or higher)

## Getting Started

The application requires running two processes in separate terminals:

### Terminal 1: Dashboard Microfrontend

The dashboard needs to be built and served with CORS enabled:

```bash
# Option 1: Using the dashboard serve script (builds and serves)
cd dashboard
pnpm serve
```

Or use the root script:
```bash
pnpm dashboard:serve
```

This will:
1. Build the dashboard application
2. Serve it with CORS enabled (default port: 3000)

### Terminal 2: Host Application

Once the dashboard is being served, start the host application:

```bash
# From the host directory
cd host
pnpm dev
```

Or use the root script:
```bash
pnpm host:dev
```

The host application will run on port 5173 (default Vite port).

## Available Scripts

### Root Level Scripts

- `pnpm dashboard:serve` - Build and serve the dashboard with CORS
- `pnpm host:dev` - Start the host development server
- `pnpm build:dashboard` - Build the dashboard only

### Dashboard Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm serve` - Build and serve with CORS enabled
- `pnpm lint` - Run linter

### Host Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm lint` - Run linter

## Architecture

This project uses single-spa to create a microfrontend architecture:

1. The **host** application is the shell that loads and orchestrates microfrontends
2. The **dashboard** is a standalone microfrontend that gets loaded into the host
3. The dashboard is built and served separately with CORS to simulate a real microfrontend deployment

## Development Workflow

1. Start the dashboard serve process (Terminal 1)
2. Start the host dev server (Terminal 2)
3. Navigate to the host application URL (typically http://localhost:5173)
4. Make changes to either application - the host has hot reload, dashboard needs rebuild

## Troubleshooting

- **CORS errors**: Make sure the dashboard is being served with the `--cors` flag via `serve`
- **Dashboard not loading**: Verify the dashboard serve process is running and check the port in the host configuration
- **Port conflicts**: If ports are already in use, you can modify the ports in the respective vite.config.ts files