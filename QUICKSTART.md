# Plugin Web - Quick Start Guide

## Overview

Plugin Web is a professional web-based audio plugin builder that enables musicians of any skill level to create, test, and share custom audio plugins without writing code.

## Features

- ✨ **Visual Node Editor**: Drag-and-drop audio processing nodes
- 🎵 **Real-Time Audio**: Web Audio API + AudioWorklet for professional-grade processing
- 🎹 **MIDI Support**: Virtual keyboard, computer keyboard mapping, and external MIDI devices
- 📊 **Live Visualization**: Waveform, spectrum analyzer, and level meters
- 👥 **Collaboration**: Real-time multiplayer editing
- 📦 **Multi-Format Export**: WAM, HTML/WASM, and VST3/AU (premium)
- 🛒 **Marketplace**: Share, discover, and monetize plugins

## Quick Start

### Prerequisites

- Node.js 18+ and npm 9+
- Docker (optional, for easy database setup)

### Installation

```bash
# Clone repository
git clone <repository-url>
cd plugin_web

# Run setup script (Unix/Mac)
chmod +x setup.sh
./setup.sh

# Or install manually
npm install
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
```

### Start Development

```bash
# Start all services
npm run dev
```

Visit:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## Project Structure

```
plugin_web/
├── apps/
│   ├── web/              # Next.js frontend
│   └── api/              # Express.js backend
├── packages/
│   ├── audio-engine/     # Web Audio API engine
│   ├── ui/               # Shared components
│   └── db/               # Prisma database
├── docs/                 # Documentation
└── docker-compose.yml    # Docker services
```

## Available Scripts

```bash
# Development
npm run dev              # Start all dev servers
npm run build            # Build all packages
npm run test             # Run tests
npm run lint             # Lint code

# Database
npm run db:migrate       # Run migrations
npm run db:studio        # Open Prisma Studio

# Docker
docker-compose up        # Start all services
docker-compose down      # Stop all services
```

## Key Technologies

- **Frontend**: Next.js, React, TypeScript, TailwindCSS, React Flow
- **Backend**: Express.js, PostgreSQL, Prisma, Redis, Socket.io
- **Audio**: Web Audio API, AudioWorklet, WASM
- **DevOps**: Docker, Turborepo, GitHub Actions

## Documentation

- [Architecture Overview](./docs/architecture.md)
- [Deployment Guide](./docs/deployment.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [API Documentation](./apps/api/README.md)

## Common Tasks

### Creating a Plugin

1. Navigate to http://localhost:3000/app/editor
2. Drag nodes from the library onto the canvas
3. Connect nodes by dragging between ports
4. Adjust parameters in the properties panel
5. Test with the playback controls
6. Save or export your plugin

### Adding a New Audio Node

See [Contributing Guide](./CONTRIBUTING.md#adding-a-new-audio-node)

### Running Tests

```bash
# All tests
npm run test

# Specific package
npm run test --filter=@plugin-web/audio-engine

# With coverage
npm run test:coverage
```

## Troubleshooting

### Port already in use

```bash
# Kill process on port 3000 or 3001
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

### Database connection error

1. Ensure PostgreSQL is running: `docker-compose up -d postgres`
2. Check `DATABASE_URL` in `apps/api/.env`
3. Run migrations: `npm run db:migrate`

### Audio not working

1. Ensure you're using HTTPS (or localhost)
2. Check browser console for errors
3. Click anywhere to initialize AudioContext (browser requirement)

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

MIT License - see [LICENSE](./LICENSE) for details.

## Support

- **Documentation**: [/docs](./docs)
- **Issues**: [GitHub Issues](<repository-url>/issues)
- **Discussions**: [GitHub Discussions](<repository-url>/discussions)

---

Built with ❤️ by the Plugin Web community
