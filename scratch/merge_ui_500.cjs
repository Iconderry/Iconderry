// Merge and Validate 500 UI Buttons & Interface Icons
const fs = require('fs');

const part1 = JSON.parse(fs.readFileSync('scratch/ui_part1.json', 'utf8'));
const part2 = JSON.parse(fs.readFileSync('scratch/ui_part2.json', 'utf8'));

const all = [...part1, ...part2];
console.log('Total items loaded:', all.length);

if (all.length !== 500) {
  console.error('ERROR: Expected 500 items, got', all.length);
  process.exit(1);
}

// Check IDs
const idSet = new Set();
const titleSet = new Set();
all.forEach((item, index) => {
  if (idSet.has(item.id)) {
    console.error(`Duplicate ID found at index ${index}: ${item.id}`);
  }
  idSet.add(item.id);

  if (!item.svgCode.startsWith('<svg') || !item.svgCode.endsWith('</svg>')) {
    console.error(`Malformed SVG at index ${index} (${item.title}):`, item.svgCode);
  }
});

console.log('Unique IDs:', idSet.size);

const fileContent = `// UI & Buttons Pack - 500 Essential UI Shapes & Interface Glyphs
export const UI_BUTTONS_ELEMENTS = ${JSON.stringify(all, null, 2)};
`;

fs.writeFileSync('src/uiButtonsData.js', fileContent);
console.log('Successfully written src/uiButtonsData.js with 500 UI icons!');
