# Atlas Hideaway

A marketing website for an eco guesthouse in Morocco's Atlas Mountains. Built with React, TypeScript, and modern web technologies.

## Project Overview

**Atlas Hideaway** is a React + TypeScript web application that showcases an eco guesthouse experience in the Atlas Mountains. The site features information about accommodations, experiences, work-stay programs, and local culture.

### Key Features

- **Home Page**: Hero section, audience cards, and call-to-action
- **About**: Information about the guesthouse and its values
- **Accommodation**: Room types and lodging details
- **Experiences**: Activities and cultural experiences
- **Work-Stay Program**: Details about volunteering opportunities
- **Gallery**: Visual showcase of the property and surroundings
- **Contact**: Contact information and inquiry form

## Technology Stack

- **Framework**: Vite + React 18
- **Language**: TypeScript
- **UI Components**: shadcn-ui (Radix UI primitives)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **State Management**: TanStack Query (React Query)
- **Form Handling**: React Hook Form + Zod validation
- **Testing**: Vitest + Testing Library

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher (comes with Node.js)
- **Git**: For version control

You can install Node.js using [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) (recommended) or download it directly from [nodejs.org](https://nodejs.org/).

## Local Development Setup

### Step 1: Clone the Repository

```sh
git clone https://github.com/laalouabdlwahab05-collab/atlas-hideaway-a103a0d4.git
cd atlas-hideaway-a103a0d4
```

### Step 2: Install Dependencies

```sh
npm install
```

This will install all required dependencies listed in `package.json`.

### Step 3: Start the Development Server

```sh
npm run dev
```

The development server will start on `http://localhost:8080` with hot module replacement (HMR) enabled. Open this URL in your browser to view the application.

### Step 4: Build for Production

```sh
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Step 5: Preview Production Build

```sh
npm run preview
```

This serves the production build locally so you can test it before deploying.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 8080 |
| `npm run build` | Create production build |
| `npm run build:dev` | Create development build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```
atlas-hideaway-a103a0d4/
├── public/              # Static assets (favicon, robots.txt, etc.)
├── src/
│   ├── assets/         # Image assets
│   ├── components/     # React components
│   │   ├── home/       # Home page specific components
│   │   ├── layout/     # Layout components (Header, Footer)
│   │   └── ui/         # shadcn-ui components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── pages/          # Page components
│   ├── test/           # Test files
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite configuration
└── tailwind.config.ts  # Tailwind CSS configuration
```

## Configuration Files

- **`vite.config.ts`**: Vite bundler configuration (plugins, server, aliases)
- **`tsconfig.json`**: TypeScript compiler options
- **`tailwind.config.ts`**: Tailwind CSS customization
- **`components.json`**: shadcn-ui component configuration
- **`eslint.config.js`**: ESLint rules and settings

## Path Aliases

The project uses the `@/` alias to reference the `src/` directory:

```typescript
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
```

## Deployment

### Build the Project

```sh
npm run build
```

This generates optimized static files in the `dist/` directory.

### Deploy to Static Hosting

You can deploy the `dist/` folder to any static hosting service:

- **Vercel**: Connect your GitHub repository or deploy via CLI
- **Netlify**: Drag and drop the `dist/` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions to build and deploy
- **AWS S3 + CloudFront**: Upload `dist/` to an S3 bucket and configure CloudFront
- **Any web server**: Upload the contents of `dist/` to your web server's public directory

### Environment Variables

Currently, the project doesn't require environment variables. If you need to add them:

1. Create a `.env` file in the root directory
2. Add your variables (e.g., `VITE_API_URL=https://api.example.com`)
3. Access them in code using `import.meta.env.VITE_API_URL`
4. Add `.env` to `.gitignore` (never commit secrets)

## Development Tips

- **Hot Module Replacement**: Changes to components will automatically reload in the browser
- **TypeScript**: The project uses strict typing - fix type errors as you code
- **ESLint**: Run `npm run lint` to check for code quality issues
- **Components**: Use shadcn-ui CLI to add new components: `npx shadcn-ui@latest add [component]`

## Troubleshooting

### Port Already in Use

If port 8080 is already in use, you can change it in `vite.config.ts`:

```typescript
server: {
  port: 3000, // Change to any available port
}
```

### Dependencies Issues

If you encounter dependency issues:

```sh
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

If the build fails, check:

1. TypeScript errors: `npm run lint`
2. Missing dependencies: `npm install`
3. Node version compatibility: Ensure you're using Node.js 18+

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Test your changes: `npm test` and `npm run build`
4. Commit your changes: `git commit -m "Add your commit message"`
5. Push to the branch: `git push origin feature/your-feature-name`
6. Open a Pull Request

## License

This project is private and proprietary.

## Support

For questions or issues, please open an issue in the GitHub repository or contact the project maintainers.
