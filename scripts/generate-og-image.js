#!/usr/bin/env node

/**
 * Script to generate og-image.png from og-image.svg
 * 
 * This script requires sharp to be installed:
 * npm install --save-dev sharp
 * 
 * Usage: node scripts/generate-og-image.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '..');
const svgPath = path.join(projectRoot, 'public', 'og-image.svg');
const pngPath = path.join(projectRoot, 'public', 'og-image.png');

async function generateOGImage() {
  try {
    // Check if sharp is available
    let sharp;
    try {
      sharp = (await import('sharp')).default;
    } catch (error) {
      console.error('\n❌ Error: sharp package not found.');
      console.error('   Please install it first: npm install --save-dev sharp\n');
      console.log('Alternatively, you can:');
      console.log('1. Use an online SVG to PNG converter (search for "svg to png converter")');
      console.log('2. Use a design tool like Figma, Canva, or Photoshop');
      console.log('3. Use ImageMagick: convert public/og-image.svg -resize 1200x630 public/og-image.png');
      process.exit(1);
    }

    // Check if SVG exists
    if (!fs.existsSync(svgPath)) {
      console.error(`❌ Error: ${svgPath} not found.`);
      process.exit(1);
    }

    console.log('🖼️  Generating og-image.png from og-image.svg...');
    
    // Read SVG
    const svgBuffer = fs.readFileSync(svgPath);
    
    // Convert to PNG with exact dimensions
    await sharp(svgBuffer)
      .resize(1200, 630, {
        fit: 'fill',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .png()
      .toFile(pngPath);
    
    console.log(`✅ Success! Created ${pngPath}`);
    console.log('   Dimensions: 1200x630 pixels');
    console.log('   File size:', (fs.statSync(pngPath).size / 1024).toFixed(2), 'KB');
    console.log('\n✨ OpenGraph image is ready for use!');
    
  } catch (error) {
    console.error('❌ Error generating image:', error.message);
    process.exit(1);
  }
}

generateOGImage();
