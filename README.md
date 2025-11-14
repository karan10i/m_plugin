# Plugin Web - Professional Audio Plugin Builder Platform

A production-grade web-based platform enabling musicians of any skill level to visually design, test, collaborate on, and monetize custom audio plugins—from simple effects to complex polyphonic synthesizers.

## 🎵 Features

- **Visual Node-Based Editor**: Drag-and-drop audio processing nodes to build plugins
- **Real-Time Audio Processing**: Web Audio API + AudioWorklet for low-latency DSP
- **MIDI Support**: Virtual keyboard, computer keyboard mapping, and external MIDI devices
- **Live Visualization**: Waveform, spectrum analyzer, level meters, signal flow highlighting
- **Collaboration**: Real-time multiplayer editing with cursor awareness and comments
- **Export Options**: Web Audio Module (WAM), Standalone HTML/WASM, VST3/AU (premium)
- **Marketplace**: Share, discover, fork, and monetize plugins and preset packs
- **Preset Management**: Save, organize, and sell preset packs for your plugins

## 🏗️ Architecture

This is a Turborepo monorepo containing:

```
plugin_web/
├── apps/
│   ├── web/              # Next.js frontend application
│   └── api/              # Express.js backend API
├── packages/
│   ├── audio-engine/     # Web Audio API DSP engine
│   ├── ui/               # Shared React components
│   ├── db/               # Prisma database schemas
│   └── config/           # Shared configurations
└── docker/               # Docker configurations
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm 9+
- PostgreSQL 15+
- Redis 7+ (for job queues)

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env

# Run database migrations
npm run db:migrate

# Start development servers
npm run dev
```

The frontend will be available at `http://localhost:3000` and the API at `http://localhost:3001`.

## 📦 Tech Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State**: Zustand
- **Node Graph**: React Flow
- **Audio**: Web Audio API + AudioWorklet
- **Real-time**: Socket.io

### Backend
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL (Prisma ORM)
- **Cache**: Redis
- **Auth**: NextAuth.js
- **Jobs**: BullMQ

### DevOps
- **Monorepo**: Turborepo
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **Hosting**: Vercel (frontend), Render (backend)

## 📚 Documentation

- [Architecture Overview](./docs/architecture.md)
- [Audio Engine Guide](./packages/audio-engine/README.md)
- [API Documentation](./apps/api/README.md)
- [Deployment Guide](./docs/deployment.md)
- [Contributing](./CONTRIBUTING.md)

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests in specific workspace
npm run test --filter=@plugin-web/audio-engine

# E2E tests
npm run test:e2e
```

## 🛠️ Development

```bash
# Lint all workspaces
npm run lint

# Format code
npm run format

# Type check
npm run type-check

# Clean build artifacts
npm run clean
```

## 📄 License

MIT License - see [LICENSE](./LICENSE) for details.

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](./CONTRIBUTING.md) before submitting PRs.

## 🙏 Acknowledgments

Built with modern web technologies and inspired by professional DAWs like Ableton Live, FL Studio, and Logic Pro.
