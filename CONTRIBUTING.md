# Contributing to Plugin Web

Thank you for your interest in contributing to Plugin Web! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and constructive in all interactions. We're building a community of musicians and developers working together.

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+
- Git
- Docker (optional, for local development)

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/plugin_web.git
   cd plugin_web
   ```
3. Add upstream remote:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/plugin_web.git
   ```

### Install Dependencies

```bash
npm install
```

### Run Development Environment

```bash
# Start database services (Docker)
docker-compose up -d postgres redis

# Run migrations
cd packages/db && npm run migrate && cd ../..

# Start dev servers
npm run dev
```

## Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

Branch naming conventions:
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Adding tests

### 2. Make Your Changes

- Write clean, readable code
- Follow existing code style
- Add comments for complex logic
- Update documentation if needed

### 3. Test Your Changes

```bash
# Run all tests
npm run test

# Run linter
npm run lint

# Type check
npm run type-check
```

### 4. Commit Your Changes

Use conventional commit messages:

```bash
git commit -m "feat: add reverb node to audio engine"
git commit -m "fix: resolve canvas zoom issue in editor"
git commit -m "docs: update API documentation for plugins endpoint"
```

**Commit message format:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Formatting, missing semicolons, etc.
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

### 5. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 6. Create Pull Request

1. Go to GitHub and navigate to your fork
2. Click "Pull Request"
3. Select your feature branch
4. Fill out the PR template
5. Submit for review

## Code Style Guide

### TypeScript

```typescript
// Use interfaces for object shapes
interface PluginNode {
  id: string;
  type: string;
  parameters: NodeParameter[];
}

// Use type for unions/primitives
type NodeType = 'oscillator' | 'filter' | 'reverb';

// Prefer const over let
const frequency = 440;

// Use async/await over promises
async function fetchPlugin(id: string): Promise<Plugin> {
  const response = await fetch(`/api/plugins/${id}`);
  return response.json();
}
```

### React Components

```typescript
// Functional components with TypeScript
interface ButtonProps {
  label: string;
  onClick: () => void;
}

export function Button({ label, onClick }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>;
}

// Use memo for performance-critical components
export const ExpensiveComponent = memo(({ data }: Props) => {
  // ...
});
```

### File Organization

```
src/
├── components/          # React components
│   ├── editor/         # Editor-specific components
│   ├── ui/             # Reusable UI components
│   └── ...
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── store/              # State management
└── types/              # TypeScript types
```

## Adding New Features

### Adding a New Audio Node

1. **Create node class** in `packages/audio-engine/src/nodes/`:
   ```typescript
   export class MyCustomNode implements AudioNodeBase {
     // Implementation
   }
   ```

2. **Add to node library** in `apps/web/src/components/editor/NodeLibrary.tsx`

3. **Update node types** in type definitions

4. **Add tests** for the new node

5. **Update documentation**

### Adding a New API Endpoint

1. **Create route handler** in `apps/api/src/routes/`

2. **Add validation schema** using Zod

3. **Update Prisma schema** if database changes needed

4. **Write tests** for the endpoint

5. **Update API documentation**

## Testing

### Unit Tests

```bash
# Run unit tests
npm run test

# Run with coverage
npm run test:coverage
```

### Integration Tests

Test complete user flows:
- Creating a plugin
- Saving/loading plugins
- Exporting plugins

### E2E Tests

Use Playwright for end-to-end testing:
```bash
npm run test:e2e
```

## Documentation

Update documentation when:
- Adding new features
- Changing API endpoints
- Modifying architecture
- Adding dependencies

Documentation locations:
- `/docs` - General documentation
- `README.md` - Project overview
- Package READMEs - Package-specific docs
- Code comments - Complex logic explanation

## Pull Request Guidelines

### PR Checklist

- [ ] Code follows project style guide
- [ ] All tests pass
- [ ] New tests added for new features
- [ ] Documentation updated
- [ ] No console errors or warnings
- [ ] Commits follow conventional format
- [ ] PR description is clear and complete

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How to test these changes

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Tests pass
- [ ] Documentation updated
- [ ] No breaking changes (or documented)
```

## Review Process

1. **Automated checks** run on PR creation
2. **Code review** by maintainers
3. **Feedback addressed** by contributor
4. **Approval** required from at least one maintainer
5. **Merge** to main branch

## Getting Help

- **Discord**: Join our community Discord
- **GitHub Issues**: For bug reports and feature requests
- **GitHub Discussions**: For questions and general discussion

## Recognition

Contributors will be recognized in:
- `CONTRIBUTORS.md` file
- Release notes
- Project website (if applicable)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Plugin Web! 🎵
