# Architecture Overview

## System Architecture

The Plugin Web platform follows a modern, scalable architecture built on a Turborepo monorepo structure.

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Next.js Frontend (apps/web)                        │   │
│  │  - React 18 + TypeScript                            │   │
│  │  - React Flow (Node Graph Editor)                   │   │
│  │  - Zustand (State Management)                       │   │
│  │  - TailwindCSS (Styling)                            │   │
│  │  - Socket.io Client (Real-time sync)                │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/WebSocket
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        API LAYER                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Express.js Backend (apps/api)                      │   │
│  │  - RESTful API endpoints                            │   │
│  │  - Socket.io Server (Collaboration)                 │   │
│  │  - JWT Authentication                               │   │
│  │  - Request validation (Zod)                         │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
              ┌─────────────┼─────────────┐
              │             │             │
              ▼             ▼             ▼
     ┌─────────────┐ ┌───────────┐ ┌──────────┐
     │ PostgreSQL  │ │   Redis   │ │ S3/R2    │
     │  (Prisma)   │ │ (BullMQ)  │ │ Storage  │
     └─────────────┘ └───────────┘ └──────────┘
```

## Audio Processing Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    AUDIO PROCESSING LAYER                    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Web Audio API Context                             │    │
│  │  ┌──────────────────────────────────────────────┐ │    │
│  │  │  AudioWorklet (Low-latency processing)       │ │    │
│  │  │  - Custom DSP Processors                     │ │    │
│  │  │  - WASM-compiled nodes                       │ │    │
│  │  └──────────────────────────────────────────────┘ │    │
│  │                                                     │    │
│  │  ┌──────────────────────────────────────────────┐ │    │
│  │  │  Audio Graph Engine                          │ │    │
│  │  │  - Topological sorting                       │ │    │
│  │  │  - Signal flow management                    │ │    │
│  │  │  - Parameter automation                      │ │    │
│  │  └──────────────────────────────────────────────┘ │    │
│  │                                                     │    │
│  │  ┌──────────────────────────────────────────────┐ │    │
│  │  │  Node Library                                │ │    │
│  │  │  - Oscillators, Filters, Effects             │ │    │
│  │  │  - Modulators (LFO, Envelope)                │ │    │
│  │  │  - Utilities (Mixer, Gain, Pan)              │ │    │
│  │  └──────────────────────────────────────────────┘ │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### Plugin Creation Flow
1. User drags nodes onto canvas (React Flow)
2. Nodes stored in Zustand state
3. Connections create audio graph (AudioGraph)
4. Real-time audio processing via Web Audio API
5. On save: Graph serialized to JSON → API → PostgreSQL

### Collaborative Editing Flow
1. User joins plugin editing session
2. WebSocket connection established (Socket.io)
3. Changes broadcast to all connected clients
4. Operational Transformation resolves conflicts
5. Activity log persisted to database

### Plugin Export Flow
1. User requests export (WAM/HTML/VST)
2. Node graph sent to compilation service
3. FAUST code generated from graph (if applicable)
4. WASM compiled via FAUST compiler
5. Plugin bundle packaged with UI
6. Download link returned to user

## Package Structure

### Apps
- **apps/web**: Next.js frontend application
- **apps/api**: Express.js backend API

### Packages
- **packages/audio-engine**: Core audio processing engine
- **packages/ui**: Shared React UI components
- **packages/db**: Prisma database schemas and client
- **packages/config**: Shared configuration files

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **UI Library**: React 18
- **State**: Zustand
- **Node Graph**: React Flow
- **Styling**: TailwindCSS
- **Audio**: Web Audio API + AudioWorklet

### Backend
- **Runtime**: Node.js 18
- **Framework**: Express.js
- **Database**: PostgreSQL + Prisma ORM
- **Cache/Queue**: Redis + BullMQ
- **Real-time**: Socket.io
- **Validation**: Zod

### Infrastructure
- **Monorepo**: Turborepo
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **Hosting**: Vercel (frontend), Render/Railway (backend)

## Security

- **Authentication**: JWT tokens with refresh mechanism
- **Password Hashing**: bcrypt
- **Input Validation**: Zod schemas on all endpoints
- **CORS**: Configured for frontend domain only
- **Helmet**: Security headers middleware
- **Rate Limiting**: Per-IP request throttling

## Performance Considerations

### Frontend
- Code splitting via Next.js dynamic imports
- React component memoization
- Optimistic UI updates
- Virtual scrolling for large node lists
- Canvas rendering optimization (60 FPS target)

### Backend
- Database query optimization (indexes, pagination)
- Redis caching for frequently accessed data
- Connection pooling (PostgreSQL)
- Job queue for async tasks (compilation)
- Horizontal scaling via stateless API design

### Audio Processing
- AudioWorklet for < 5ms latency
- Efficient parameter automation (no audio clicks)
- Lazy loading of audio nodes
- WASM compilation for CPU-intensive DSP
