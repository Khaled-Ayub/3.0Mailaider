# Next.js 14 Monorepo

A modern, scalable monorepo setup with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui components.

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

## 📋 Prerequisites

- Node.js 18.0.0 or higher
- pnpm 8.0.0 or higher

## 🛠️ Available Scripts

### Root Level
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm typecheck` - Run TypeScript type checking
- `pnpm test` - Run tests
- `pnpm clean` - Clean build artifacts
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting

### Web App
- `pnpm --filter web dev` - Start web app development server
- `pnpm --filter web build` - Build web app for production
- `pnpm --filter web start` - Start web app production server
- `pnpm --filter web lint` - Run ESLint on web app
- `pnpm --filter web typecheck` - Run TypeScript type checking on web app
- `pnpm --filter web test` - Run tests on web app
- `pnpm --filter web clean` - Clean web app build artifacts

## 🏗️ Project Structure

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

## 🛠️ Technology Stack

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

## 📚 Documentation

- [Getting Started Guide](docs/GETTING_STARTED.md) - Comprehensive setup and development guide

## 🔧 Development

### Code Quality Checks

```bash
# Run all quality checks
pnpm lint && pnpm typecheck && pnpm format:check

# Fix linting issues
pnpm lint --fix

# Format code
pnpm format
```

### Environment Variables

1. Copy the example environment file:
   ```bash
   cp env.example .env.local
   ```

2. Update the values in `.env.local` as needed.

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

The application is configured with `output: 'standalone'` for easy deployment to various platforms.

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Run quality checks: `pnpm lint && pnpm typecheck && pnpm build`
4. Commit your changes
5. Create a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the [Getting Started Guide](docs/GETTING_STARTED.md)
2. Run `pnpm lint && pnpm typecheck` to identify issues
3. Create an issue with detailed information

---

Built with ❤️ using Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui 