# Atlas Hideaway - Codebase Overview & Migration Guide

## Codebase Overview

**Atlas Hideaway** is a React + TypeScript single-page application (SPA) built for marketing an eco guesthouse in Morocco's Atlas Mountains. The project was originally created in Lovable.dev but has been migrated to run independently in a local development environment.

### Application Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Browser                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │              React Router DOM                     │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │           App Component                     │  │  │
│  │  │  ┌──────────────────────────────────────┐  │  │  │
│  │  │  │    Query Client Provider              │  │  │  │
│  │  │  │  ┌────────────────────────────────┐  │  │  │  │
│  │  │  │  │   Tooltip Provider             │  │  │  │  │
│  │  │  │  │  ┌──────────────────────────┐  │  │  │  │  │
│  │  │  │  │  │    Route Components       │  │  │  │  │  │
│  │  │  │  │  │  (Pages)                  │  │  │  │  │  │
│  │  │  │  │  └──────────────────────────┘  │  │  │  │  │
│  │  │  │  └────────────────────────────────┘  │  │  │  │
│  │  │  └──────────────────────────────────────┘  │  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Technology Stack

#### Core Framework
- **Vite 5.4.19**: Build tool and development server
- **React 18.3.1**: UI library
- **TypeScript 5.8.3**: Type safety
- **React Router DOM 6.30.1**: Client-side routing

#### UI & Styling
- **Tailwind CSS 3.4.17**: Utility-first CSS framework
- **shadcn-ui**: Component library built on Radix UI primitives
- **Radix UI**: Headless UI component primitives (40+ components)
- **Lucide React**: Icon library
- **Framer Motion**: Animation library

#### State & Data Management
- **TanStack Query (React Query) 5.83.0**: Server state management
- **React Hook Form 7.61.1**: Form state management
- **Zod 3.25.76**: Schema validation

#### Development Tools
- **ESLint 9.32.0**: Code linting
- **TypeScript ESLint**: TypeScript-specific linting
- **Vitest 3.2.4**: Unit testing framework
- **Testing Library**: React component testing

### Project Structure

```
atlas-hideaway-a103a0d4/
│
├── public/                          # Static assets served directly
│   ├── favicon.ico                 # Site favicon
│   ├── placeholder.svg             # Placeholder image
│   └── robots.txt                  # SEO robots file
│
├── src/
│   ├── assets/                     # Image assets
│   │   ├── campfire.jpg
│   │   ├── courtyard.jpg
│   │   ├── dorm-room.jpg
│   │   ├── hero-mountains.jpg
│   │   ├── hiking.jpg
│   │   ├── private-room.jpg
│   │   ├── romantic-dinner.jpg
│   │   └── workspace.jpg
│   │
│   ├── components/                 # React components
│   │   ├── home/                  # Home page specific components
│   │   │   ├── AudienceCards.tsx  # Target audience cards
│   │   │   ├── CTASection.tsx     # Call-to-action section
│   │   │   ├── HeroSection.tsx    # Hero banner
│   │   │   └── StorySection.tsx   # Brand story section
│   │   │
│   │   ├── layout/                # Layout components
│   │   │   ├── Footer.tsx         # Site footer
│   │   │   ├── Header.tsx         # Site header/navigation
│   │   │   └── Layout.tsx         # Main layout wrapper
│   │   │
│   │   ├── ui/                    # shadcn-ui components
│   │   │                           # (Radix UI based components)
│   │   │
│   │   └── NavLink.tsx            # Navigation link component
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── use-mobile.tsx         # Mobile device detection
│   │   └── use-toast.ts           # Toast notification hook
│   │
│   ├── lib/                        # Utility functions
│   │   └── utils.ts               # Common utilities (cn helper)
│   │
│   ├── pages/                      # Page components (routes)
│   │   ├── About.tsx              # About page
│   │   ├── Accommodation.tsx      # Accommodation page
│   │   ├── Contact.tsx            # Contact page
│   │   ├── Experiences.tsx        # Experiences page
│   │   ├── Gallery.tsx            # Gallery page
│   │   ├── Index.tsx              # Home page
│   │   ├── NotFound.tsx           # 404 page
│   │   └── WorkStay.tsx           # Work-stay program page
│   │
│   ├── test/                       # Test files
│   │   ├── example.test.ts        # Example test
│   │   └── setup.ts               # Test setup
│   │
│   ├── App.tsx                     # Main app component (routes)
│   ├── main.tsx                    # Application entry point
│   ├── index.css                   # Global styles & Tailwind directives
│   └── vite-env.d.ts              # Vite type definitions
│
├── index.html                      # HTML template
├── package.json                    # Dependencies & scripts
├── package-lock.json              # Locked dependency versions
├── tsconfig.json                   # TypeScript configuration
├── tsconfig.app.json              # App-specific TS config
├── tsconfig.node.json             # Node-specific TS config
├── vite.config.ts                 # Vite configuration
├── vitest.config.ts               # Vitest configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── postcss.config.js              # PostCSS configuration
├── components.json                 # shadcn-ui configuration
├── eslint.config.js               # ESLint configuration
└── README.md                       # Project documentation
```

### Key Components & Pages

#### Pages (Routes)
1. **Home (`/`)** - Landing page with hero, audience cards, and CTA
2. **About (`/about`)** - Information about the guesthouse
3. **Accommodation (`/accommodation`)** - Room types and lodging
4. **Experiences (`/experiences`)** - Activities and cultural experiences
5. **Work-Stay (`/work-stay`)** - Volunteer program details
6. **Gallery (`/gallery`)** - Photo gallery
7. **Contact (`/contact`)** - Contact form and information
8. **NotFound (`*`)** - 404 error page

#### Core App Structure
- **App.tsx**: Sets up providers (QueryClient, TooltipProvider) and routes
- **main.tsx**: React entry point, mounts App to DOM
- **Layout.tsx**: Wraps pages with Header and Footer

### Configuration Files Explained

#### `vite.config.ts`
- **Server**: Configured for port 8080, HMR enabled
- **Plugins**: React SWC plugin for fast compilation
- **Aliases**: `@/` maps to `src/` directory
- **Removed**: `lovable-tagger` plugin (Lovable dependency)

#### `package.json`
- **Scripts**: Development, build, test, lint commands
- **Dependencies**: Production dependencies (React, UI libraries)
- **DevDependencies**: Development tools (TypeScript, Vite, ESLint, testing)
- **Removed**: `lovable-tagger` from devDependencies

#### `tailwind.config.ts`
- Tailwind CSS configuration
- Extends default theme
- Uses CSS variables for theming (via shadcn-ui)

#### `tsconfig.json`
- TypeScript compiler options
- Path aliases configured (`@/*` → `./src/*`)
- Relaxed strict mode settings (for development speed)

### Data Flow

```
User Action → React Component → State Update → UI Re-render
     ↓
Form Input → React Hook Form → Zod Validation → Submit Handler
     ↓
API Call → TanStack Query → Cache/State → Component Update
```

### Styling Approach

1. **Tailwind CSS**: Utility classes for styling
2. **shadcn-ui**: Pre-built accessible components
3. **CSS Variables**: Theme customization via CSS custom properties
4. **Component Styles**: Co-located with components using Tailwind

### Development Workflow

1. **Development**: `npm run dev` - Starts Vite dev server with HMR
2. **Building**: `npm run build` - Creates optimized production build
3. **Testing**: `npm test` - Runs Vitest test suite
4. **Linting**: `npm run lint` - Checks code quality

---

## Migration from Lovable.dev - Step by Step Guide

This guide details the steps taken to disconnect the project from Lovable.dev and enable independent local development.

### What Was Removed

The following Lovable.dev dependencies and configurations were removed:

1. **`lovable-tagger` Package**: Development-time component tagging plugin
2. **Vite Plugin**: `componentTagger()` from vite.config.ts
3. **Meta Tag URLs**: OpenGraph/Twitter image URLs pointing to lovable.dev
4. **Documentation**: Lovable-specific instructions in README.md

### Step-by-Step Migration Instructions

#### Step 1: Remove Lovable Vite Plugin

**File**: `vite.config.ts`

**Changes Made**:
- Removed import: `import { componentTagger } from "lovable-tagger";`
- Removed plugin from array: `mode === "development" && componentTagger()`
- Simplified plugin array to only include `react()`

**Before**:
```typescript
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
}));
```

**After**:
```typescript
export default defineConfig({
  plugins: [react()],
});
```

**Impact**: No runtime impact - `lovable-tagger` was only for development-time component identification in Lovable's editor.

---

#### Step 2: Remove Package Dependency

**File**: `package.json`

**Changes Made**:
- Removed `"lovable-tagger": "^1.1.13"` from devDependencies

**Action Required**:
```bash
npm install
```
This updates `package-lock.json` and removes the package from `node_modules/`.

**Impact**: Reduces bundle size (though it was dev-only) and removes external dependency.

---

#### Step 3: Update OpenGraph Meta Tags

**File**: `index.html`

**Changes Made**:
- Replaced `https://lovable.dev/opengraph-image-p98pqg.png` with `/og-image.png`

**Before**:
```html
<meta property="og:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
<meta name="twitter:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />
```

**After**:
```html
<meta property="og:image" content="/og-image.png" />
<meta name="twitter:image" content="/og-image.png" />
```

**Action Required**: 
1. Create an OpenGraph image (`og-image.png`) with dimensions 1200x630 pixels
2. Place it in the `public/` directory
3. The image will be served at `/og-image.png` automatically

**Alternative Options**:
- Use a CDN URL: `https://your-cdn.com/og-image.png`
- Use a placeholder service temporarily: `https://via.placeholder.com/1200x630`

**Impact**: Ensures social media previews work correctly without referencing Lovable.dev assets.

---

#### Step 4: Update README Documentation

**File**: `README.md`

**Changes Made**:
- Replaced all Lovable.dev-specific instructions
- Added comprehensive local development setup guide
- Included technology stack overview
- Added project structure documentation
- Added deployment instructions (independent of Lovable)

**New Sections Added**:
- Project Overview
- Technology Stack
- Prerequisites
- Local Development Setup (detailed steps)
- Available Scripts
- Project Structure
- Configuration Files
- Path Aliases
- Deployment Instructions
- Development Tips
- Troubleshooting

**Impact**: Provides standalone documentation for new developers joining the project.

---

#### Step 5: Verify Local Development Setup

**Actions to Verify**:

1. **Install Dependencies**:
   ```bash
   npm install
   ```
   - Should complete without errors
   - Should not install `lovable-tagger`

2. **Start Development Server**:
   ```bash
   npm run dev
   ```
   - Server should start on `http://localhost:8080`
   - Application should load in browser
   - Hot module replacement should work

3. **Test Application**:
   - Navigate to all routes (`/`, `/about`, `/accommodation`, etc.)
   - Verify all pages load correctly
   - Check for any console errors

4. **Build for Production**:
   ```bash
   npm run build
   ```
   - Should create `dist/` directory
   - Should complete without errors
   - No references to Lovable in build output

5. **Verify No Lovable References**:
   ```bash
   # Search for any remaining references (except in git history)
   grep -r "lovable" --exclude-dir=node_modules --exclude-dir=.git
   ```
   - Should return no results (or only in this migration doc)

---

### Post-Migration Checklist

- [x] Removed `lovable-tagger` from `package.json`
- [x] Removed `componentTagger` from `vite.config.ts`
- [x] Updated OpenGraph meta tags in `index.html`
- [x] Rewrote `README.md` with local development instructions
- [ ] Created `og-image.png` in `public/` directory (action required)
- [ ] Ran `npm install` to update dependencies
- [ ] Verified `npm run dev` works correctly
- [ ] Tested all routes in browser
- [ ] Verified `npm run build` completes successfully
- [ ] Confirmed no Lovable references remain in codebase

---

### What Wasn't Changed

The following aspects of the project remain unchanged (no Lovable dependencies):

- **Git Remote**: Points to GitHub repository (independent)
- **Source Code**: All React components and logic are independent
- **Dependencies**: All production dependencies are standard npm packages
- **Assets**: All images and assets are local
- **Configuration**: Build tools and configurations are standard Vite/React setup

---

### Additional Notes

#### Component Tagging
The `lovable-tagger` plugin was a development-time tool used by Lovable's visual editor to identify components. Removing it has **zero impact** on the application's functionality or runtime behavior.

#### OpenGraph Images
The OpenGraph image is important for social media sharing (Facebook, Twitter, LinkedIn). Make sure to:
- Create an attractive 1200x630px image
- Include the Atlas Hideaway branding
- Place it in the `public/` folder

#### Development Workflow
After migration, you can develop completely independently:
- Edit code locally
- Use any IDE or editor
- Deploy to any hosting service
- No connection to Lovable.dev required

#### Future Development
The project is now a standard React + Vite application:
- Add features using standard React patterns
- Use shadcn-ui CLI to add new components: `npx shadcn-ui@latest add [component]`
- Deploy to Vercel, Netlify, or any static hosting service
- No special tools or platforms required

---

### Getting Started (After Migration)

1. **Clone the repository** (if not already done)
2. **Install dependencies**: `npm install`
3. **Start development server**: `npm run dev`
4. **Open browser**: Navigate to `http://localhost:8080`
5. **Start coding**: Make changes and see them live with HMR

The project is now fully independent and ready for local development!

---

### Troubleshooting Migration Issues

**Issue**: `npm install` fails
- **Solution**: Delete `node_modules/` and `package-lock.json`, then run `npm install` again

**Issue**: Build errors after removing lovable-tagger
- **Solution**: Ensure you've removed both the import and usage from `vite.config.ts`

**Issue**: Missing OpenGraph image
- **Solution**: Create `og-image.png` (1200x630px) and place it in `public/` directory

**Issue**: Application won't start
- **Solution**: Check that all dependencies installed correctly with `npm install`

---

### Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [shadcn-ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [React Router Documentation](https://reactrouter.com/)
- [TanStack Query Documentation](https://tanstack.com/query)

---

**Migration completed**: The project is now fully independent of Lovable.dev and ready for local development! 🚀
