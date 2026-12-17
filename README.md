# Adxps Frontend Documentations

Adxps Frontend is a scalable frontend monorepo powered by Turborepo, Next.js, and Tailwind CSS. It hosts multiple domain specific applications and shared packages, enabling fast development, consistent UI, and code reuse across teams.

## Tech Stacks

- Monorepo: Turborepo
- Framework: Next.js
- Styling: Tailwind CSS
- Language: TypeScript
- Linting: ESLint (shared config)
- Formatting: Prettier
- Package Manager: pnpm (recommended)

## What's inside ?

This repo includes the following packages/apps:

### Apps

- `account`: User account and profile management
- `admin`: Admin dashboard and internal management tools
- `auth`: Authentication and authorization flows
- `core`: Core application shell
- `taxation`: Tax-related services and workflows
- `travel`: Travel services and booking flows
- `consult`: Consultation and advisory services
- `event`: Event management and registration
- `kirtan-saanjh`: Community devotional event portal

### Packages
- `@workspace/ui`: Shared React component library styled with Tailwind CSS (shadcn/ui)
- `@workspace/utils`: Common utility and helper functions
- `@workspace/types`: Shared TypeScript types and interfaces
- `@workspace/eslint-config`: Centralized ESLint configuration for the entire monorepo
- `@workspace/typescript-config`: Shared tsconfig base configurations

## Prerequisites
- Node.js >= 20
- pnpm >= 10.4.1

## Getting Started

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Environment Configuration
Run the setup script to create `.env.local` for the root and all 9 apps from `.env.example`, append any missing keys, and verify backend reachability:
```bash
pnpm setup:env
```

### 3. Running Apps

#### 1. Development Mode
```bash
pnpm dev
```

#### 2. Production Mode

It is best to deploy each app independently. First build all applications and then go to a specific application and run its start scripts.

First build the apps using the following command
```bash
pnpm build
```

then,
```bash
cd apps/core
pnpm start
```

## Testing & Validation

```bash
pnpm lint       # Run ESLint across all packages and apps
pnpm typecheck  # Run tsc --noEmit across all 9 apps
pnpm test:e2e   # Run Playwright smoke tests (requires running apps)
```






