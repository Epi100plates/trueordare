// Simple script to generate placeholder PNG icons
// Run with: node scripts/generate-icons.js
// Or just use any 192x192 and 512x512 PNG icons in /public

const fs = require('fs');
const path = require('path');

// Minimal valid 1x1 purple PNG (will be replaced with real icons)
// This is just to have valid PNG files for development
const createMinimalPNG = (size) => {
  // Create a simple valid PNG with solid color
  const { createCanvas } = require('canvas') || {};
  if (!createCanvas) {
    console.log('Canvas not available. Please add real icon files to /public');
    console.log('Files needed: icon-192.png, icon-512.png');
    return;
  }
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Background
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#7c3aed');
  gradient.addColorStop(0.5, '#ec4899');
  gradient.addColorStop(1, '#f43f5e');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Text
  ctx.fillStyle = 'white';
  ctx.font = `bold ${size * 0.18}px Poppins, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('P/W', size / 2, size / 2);

  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(__dirname, '..', 'public', `icon-${size}.png`), buffer);
  console.log(`Created icon-${size}.png`);
};

try {
  createMinimalPNG(192);
  createMinimalPNG(512);
} catch (e) {
  console.log('Skipping icon generation (canvas not available).');
  console.log('Place any 192x192 and 512x512 PNG files in /public as:');
  console.log('  icon-192.png');
  console.log('  icon-512.png');
}
