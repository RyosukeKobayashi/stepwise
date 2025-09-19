# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Turborepo monorepo for a mobile-first application with NestJS API backend, PostgreSQL database, and AWS infrastructure. The project uses pnpm workspaces and includes comprehensive tooling for development, testing, and deployment.

## Architecture

### Monorepo Structure
- **apps/**: Application packages
  - `mobile`: Expo/React Native mobile application (main client)
  - `api`: NestJS API server with PostgreSQL integration (port 3002)
  - `web`: Next.js web application (port 3000, optional admin/dashboard)
  - `infra`: AWS CDK infrastructure-as-code project
- **packages/**: Shared packages
  - `@repo/ui`: Shared React component library
  - `@repo/eslint-config`: ESLint configurations for different environments
  - `@repo/typescript-config`: Shared TypeScript configurations

### Technology Stack
- **Package Manager**: pnpm (v9.0.0)
- **Build System**: Turborepo with task orchestration
- **Mobile**: Expo + React Native 0.81 with React 19
- **API**: NestJS 11+ with TypeORM + PostgreSQL
- **Web**: Next.js 15.5+ with React 19+ (optional)
- **Infrastructure**: AWS CDK with TypeScript
- **Database**: PostgreSQL 15 (local via Docker, AWS RDS in production)
- **Language**: TypeScript 5.9+
- **Linting**: ESLint with custom configurations
- **Formatting**: Prettier

## Development Commands

### Root Level Commands
```bash
# Start development for mobile + API (recommended for primary development)
pnpm turbo dev --filter=mobile --filter=api

# Start development for all apps including web
pnpm dev

# Start local database
docker compose up -d postgres

# Build all applications and packages
pnpm build

# Lint all packages
pnpm lint

# Format code across the monorepo
pnpm format

# Type check all packages
pnpm check-types

# Run tests
pnpm test
```

### Turborepo Filtering
Use Turbo filters to work with specific packages:

```bash
# Development workflows
pnpm turbo dev --filter=mobile --filter=api    # Mobile + API only
pnpm turbo dev --filter=web                     # Web app only
pnpm turbo build --filter=api                   # Build API only

# Infrastructure
pnpm turbo build --filter=infra
pnpm turbo dev --filter=infra                   # CDK watch mode
```

### App-Specific Commands

**Mobile App (Expo)**:
```bash
cd apps/mobile
pnpm dev        # Start Expo development server
pnpm start      # Alias for dev
pnpm android    # Run on Android
pnpm ios        # Run on iOS
pnpm web        # Run on web
pnpm lint       # Expo lint
```

**API Server (port 3002)**:
```bash
cd apps/api
pnpm dev        # Start with hot reload
pnpm build      # Build for production
pnpm start      # Start production build
pnpm lint       # ESLint
pnpm test       # Jest tests
pnpm test:e2e   # End-to-end tests
```

**Web App (port 3000, optional)**:
```bash
cd apps/web
pnpm dev        # Uses --turbopack for faster dev builds
pnpm build
pnpm lint       # ESLint with --max-warnings 0
pnpm check-types
```

**Infrastructure (CDK)**:
```bash
cd apps/infra
pnpm dev        # TypeScript watch mode
pnpm build      # Compile TypeScript
pnpm cdk synth  # Generate CloudFormation
pnpm cdk deploy # Deploy to AWS
pnpm cdk diff   # Compare with deployed stack
```

**UI Package**:
```bash
cd packages/ui
pnpm lint
pnpm check-types
pnpm generate:component  # Generate new React component
```

## Development Workflow

### Local Development Setup
1. **Start Database**: `docker compose up -d postgres`
2. **Start Development**: `pnpm turbo dev --filter=mobile --filter=api`
3. **Mobile Development**: Use Expo Go app or simulator
4. **API Testing**: API available at `http://localhost:3002`

### Database Management
- **Local**: PostgreSQL 15 via Docker Compose
- **Connection**: `postgresql://stepwise:password@localhost:5432/stepwise_dev`
- **Environment**: Copy `.env.example` to `.env` in `apps/api/`
- **Migrations**: TypeORM with synchronize enabled in development

### API Development
- **Framework**: NestJS with TypeORM
- **Database**: PostgreSQL with TypeORM entities
- **Environment**: `.env` file in `apps/api/`
- **CORS**: Enabled for mobile app communication
- **Hot Reload**: Automatic with `pnpm dev`

### Mobile Development  
- **Framework**: Expo with React Native 0.81
- **API Integration**: Configure base URL for API calls to localhost:3002
- **Development**: Use Expo Go app or iOS/Android simulators
- **Navigation**: React Navigation configured

### Infrastructure as Code
- **CDK**: AWS CDK v2 with TypeScript
- **Target**: ECS Fargate + RDS PostgreSQL + ALB
- **Development**: `pnpm dev` for TypeScript watch mode
- **Deployment**: `pnpm cdk deploy` (requires AWS credentials)

### Working with Shared UI Components
- UI components in `packages/ui/src/` 
- Components use TypeScript with React 19
- Export pattern: `export const ComponentName = () => {}`
- Import in mobile: `import { Button } from "@repo/ui/button"`

### TypeScript Configuration
- Base configs in `packages/typescript-config/`
- Apps extend appropriate configs (nextjs.json for Next.js, base for NestJS/CDK)
- All packages use TypeScript 5.9+ with strict type checking

### ESLint Configuration  
- Shared configs in `packages/eslint-config/`
- `base.js`: Base ESLint configuration
- `next.js`: Next.js specific rules  
- `react-internal.js`: React library specific rules
- All linting enforces zero warnings policy

### Turborepo Task Dependencies
- `build` tasks depend on upstream builds (`^build`)
- `lint` and `check-types` have dependency chains
- `dev` tasks run without caching for live reload
- `test` tasks depend on successful builds

### Adding New Components
Use the component generator in the UI package:
```bash
cd packages/ui
pnpm generate:component
```

## Important Notes

- Node.js 18+ required (specified in root package.json engines)
- Uses pnpm workspaces - avoid npm/yarn
- **Ports**: Mobile (Expo), API (3002), Web (3000), PostgreSQL (5432)
- Docker required for local PostgreSQL development
- ESLint enforces zero warnings across all packages
- **Primary Development**: Mobile app + NestJS API (web app is optional)
- AWS credentials required for CDK deployment
- TypeORM synchronize enabled in development (creates tables automatically)