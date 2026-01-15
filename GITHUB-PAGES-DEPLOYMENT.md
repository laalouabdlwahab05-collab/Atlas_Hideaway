# GitHub Pages Deployment Guide

This project is configured for deployment to GitHub Pages.

## Configuration Summary

### Changes Made

1. **Vite Configuration** (`vite.config.ts`)
   - Added `base: "/atlas-hideaway-a103a0d4/"` for correct asset paths on GitHub Pages

2. **React Router** (`src/App.tsx`)
   - Replaced `BrowserRouter` with `HashRouter` for GitHub Pages compatibility
   - All routes now work correctly with hash-based routing (`/#/about`, `/#/contact`, etc.)

3. **Package Configuration** (`package.json`)
   - Added `gh-pages` as dev dependency
   - Added `predeploy` script (runs build automatically)
   - Added `deploy` script for GitHub Pages deployment

4. **OpenGraph Meta Tags** (`index.html`)
   - Updated image paths to include base path: `/atlas-hideaway-a103a0d4/og-image.png`

## Deployment Instructions

### Initial Setup (One-time)

1. **Enable GitHub Pages** in your repository:
   - Go to: `Settings` → `Pages`
   - Under "Source", select: `Deploy from a branch`
   - Choose branch: `gh-pages` (will be created automatically)
   - Click `Save`

### Deploy to GitHub Pages

Simply run:

```bash
npm run deploy
```

This command will:
1. Build the project (`npm run build`)
2. Deploy the `dist/` folder to the `gh-pages` branch
3. Make your site available at the GitHub Pages URL

### Manual Deployment Steps

If you prefer manual deployment:

```bash
# 1. Build the project
npm run build

# 2. Deploy to GitHub Pages
npm run deploy
```

Or deploy manually:

```bash
# Build
npm run build

# Deploy using gh-pages CLI
npx gh-pages -d dist
```

## Site URL

Your site will be available at:

**https://laalouabdlwahab05-collab.github.io/atlas-hideaway-a103a0d4/**

### URL Structure

- **Home**: `https://laalouabdlwahab05-collab.github.io/atlas-hideaway-a103a0d4/`
- **About**: `https://laalouabdlwahab05-collab.github.io/atlas-hideaway-a103a0d4/#/about`
- **Accommodation**: `https://laalouabdlwahab05-collab.github.io/atlas-hideaway-a103a0d4/#/accommodation`
- **Experiences**: `https://laalouabdlwahab05-collab.github.io/atlas-hideaway-a103a0d4/#/experiences`
- **Work-Stay**: `https://laalouabdlwahab05-collab.github.io/atlas-hideaway-a103a0d4/#/work-stay`
- **Gallery**: `https://laalouabdlwahab05-collab.github.io/atlas-hideaway-a103a0d4/#/gallery`
- **Contact**: `https://laalouabdlwahab05-collab.github.io/atlas-hideaway-a103a0d4/#/contact`

**Note**: Routes use hash-based routing (`#/route`) which is required for GitHub Pages.

## Verification Checklist

After deployment, verify:

- [ ] Site is accessible at the GitHub Pages URL
- [ ] Home page loads correctly
- [ ] All routes work (test navigation)
- [ ] Images load correctly
- [ ] CSS styles are applied
- [ ] OpenGraph image is accessible (check `/og-image.png`)
- [ ] No 404 errors in browser console

## Local Development

For local development, use:

```bash
npm run dev
```

This starts the dev server at `http://localhost:8080` with the base path configured.

**Note**: In development, routes will use hash-based routing (`http://localhost:8080/#/about`).

## Troubleshooting

### Issue: Assets not loading after deployment

**Solution**: 
- Verify `base` path in `vite.config.ts` matches repository name
- Check that build output includes assets in `dist/assets/` folder
- Clear browser cache and reload

### Issue: Routes return 404

**Solution**: 
- This is normal for GitHub Pages - it doesn't support SPA routing by default
- We use `HashRouter` which uses hash-based URLs (`#/about`)
- All routes should work with the `#` prefix

### Issue: OpenGraph image not showing

**Solution**:
- Verify `og-image.png` exists in `dist/` after build
- Check that image path includes base path: `/atlas-hideaway-a103a0d4/og-image.png`
- Test image URL: `https://laalouabdlwahab05-collab.github.io/atlas-hideaway-a103a0d4/og-image.png`

### Issue: Deployment fails

**Solution**:
- Ensure you have push access to the repository
- Check that Git is configured with your credentials
- Try: `git remote -v` to verify remote URL
- Run: `npm run build` first to ensure build succeeds

## Updating the Site

To update the deployed site:

1. Make your changes
2. Commit and push to `main` branch:
   ```bash
   git add .
   git commit -m "Update site"
   git push origin main
   ```
3. Deploy:
   ```bash
   npm run deploy
   ```

## Custom Domain (Optional)

To use a custom domain:

1. Add `CNAME` file to `public/` folder:
   ```
   yourdomain.com
   ```

2. Update `vite.config.ts` base path:
   ```typescript
   base: "/",  // Change from "/atlas-hideaway-a103a0d4/" to "/"
   ```

3. Update DNS records as per GitHub Pages instructions

4. Rebuild and redeploy:
   ```bash
   npm run build
   npm run deploy
   ```

## Additional Notes

- **Hash Router**: We use `HashRouter` instead of `BrowserRouter` because GitHub Pages doesn't support server-side routing configuration. Hash-based URLs work without additional server configuration.

- **Base Path**: The base path is set to match the repository name. If you rename the repository, update the `base` path in `vite.config.ts`.

- **Build Output**: The `dist/` folder contains the production build. Never commit this folder - it's generated automatically.

- **gh-pages Branch**: The `gh-pages` branch is created and maintained by the `gh-pages` package. Do not manually edit this branch.

---

**Status**: ✅ Ready for GitHub Pages deployment!
