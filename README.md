# Adxps Frontend

Adxps Frontend is a scalable frontend monorepo powered by Turborepo, Next.js, and Tailwind CSS. It hosts multiple domain-specific applications and shared packages, enabling fast development, consistent UI, and code reuse across teams.

## Tech Stack

- Monorepo: Turborepo
- Framework: Next.js
- Styling: Tailwind CSS
- Language: TypeScript
- Linting: ESLint (shared config)
- Formatting: Prettier
- Package Manager: pnpm (recommended)

## What's inside?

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

### Packages
- `@workspace/ui`: Shared React component library styled with Tailwind CSS
- `@workspace/utils`: Common utility and helper functions
- `@workspace/types`: Shared TypeScript types and interfaces
- `@workspace/eslint-config`: Centralized ESLint configuration for the entire monorepo
- `@workspace/typescript-config`: Shared tsconfig base configurations

## Getting Started

### Prerequisites
- Node.js >= 20
- pnpm >= 10.4.1

### Install Dependencies
```
pnpm install
```

### Run All Apps in Development
```
pnpm dev
```

### Run a Specific App
```
pnpm dev --filter=account
```

