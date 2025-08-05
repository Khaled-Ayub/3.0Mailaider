# Getting Started

This monorepo contains a Next.js 14 application with TypeScript, Tailwind CSS, and shadcn/ui components.

## Prerequisites

- Node.js 18.0.0 or higher
- pnpm 8.0.0 or higher

## Quick Start

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Start the development server:**
   ```bash
   pnpm dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

### Root Level Scripts
- `pnpm dev` - Start the development server
- `pnpm build` - Build the application for production
- `pnpm start` - Start the production server
- `pnpm lint` - Run ESLint
- `pnpm typecheck` - Run TypeScript type checking
- `pnpm test` - Run tests
- `pnpm clean` - Clean build artifacts
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting

### Web App Scripts
- `pnpm --filter web dev` - Start web app development server
- `pnpm --filter web build` - Build web app for production
- `pnpm --filter web start` - Start web app production server
- `pnpm --filter web lint` - Run ESLint on web app
- `pnpm --filter web typecheck` - Run TypeScript type checking on web app
- `pnpm --filter web test` - Run tests on web app
- `pnpm --filter web clean` - Clean web app build artifacts

## Project Structure

```
├── apps/
│   └── web/                    # Next.js 14 web application
│       ├── src/
│       │   ├── app/           # App Router pages
│       │   ├── components/    # React components
│       │   │   └── ui/       # shadcn/ui components
│       │   └── lib/          # Utility functions
│       ├── public/            # Static assets
│       └── package.json
├── packages/                   # Shared packages (future)
├── docs/                      # Documentation
├── .github/                   # GitHub Actions
└── package.json              # Root package.json
```

## Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible components
- **Lucide React** - Icon library

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **pnpm** - Fast, disk space efficient package manager

## Environment Variables

1. Copy `env.example` to `.env.local`:
   ```bash
   cp env.example .env.local
   ```

2. Update the values in `.env.local` as needed.

## Development Workflow

1. **Code Quality Checks:**
   ```bash
   pnpm lint && pnpm typecheck && pnpm format:check
   ```

2. **Build Verification:**
   ```bash
   pnpm build
   ```

3. **Local Development:**
   ```bash
   pnpm dev
   ```

## Adding New Components

### shadcn/ui Components
To add new shadcn/ui components:

1. Install the component:
   ```bash
   npx shadcn@latest add [component-name]
   ```

2. Import and use in your components:
   ```tsx
   import { ComponentName } from "@/components/ui/component-name"
   ```

### Custom Components
Create new components in `apps/web/src/components/`:

```tsx
// apps/web/src/components/MyComponent.tsx
import { cn } from "@/lib/utils"

interface MyComponentProps {
  className?: string
  children: React.ReactNode
}

export function MyComponent({ className, children }: MyComponentProps) {
  return (
    <div className={cn("my-component", className)}>
      {children}
    </div>
  )
}
```

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The application is configured with `output: 'standalone'` for easy deployment to various platforms.

## Troubleshooting

### Common Issues

1. **Port already in use:**
   ```bash
   pnpm dev --port 3001
   ```

2. **TypeScript errors:**
   ```bash
   pnpm typecheck
   ```

3. **ESLint errors:**
   ```bash
   pnpm lint --fix
   ```

4. **Build issues:**
   ```bash
   pnpm clean && pnpm install && pnpm build
   ```

## Contributing

1. Create a feature branch
2. Make your changes
3. Run quality checks: `pnpm lint && pnpm typecheck && pnpm build`
4. Commit your changes
5. Create a pull request

## License

This project is licensed under the MIT License. 