// Generator for 500 Unique UI Buttons & Interface Icons
const fs = require('fs');
const path = require('path');

// Helper to create stroke SVG
function makeStrokeSvg(paths) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
}

// Helper to create filled glyph SVG
function makeFilledSvg(paths) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">${paths}</svg>`;
}

// Helper to create hybrid/dual SVG
function makeDualSvg(paths) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${paths}</svg>`;
}

console.log('Setup helper functions complete');
