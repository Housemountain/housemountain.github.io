// Regenerates data/<folder>/index.json (the list of JSON files in each folder).
// Run:  node tools/build-manifest.js
// Items are ordered by an optional "order" number inside each JSON file, then by file name.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'data');
let failed = false;

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dir = path.join(root, entry.name);
  const items = [];
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.json') || file === 'index.json') continue;
    try {
      const json = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
      items.push({ file, order: typeof json.order === 'number' ? json.order : 1e9 });
    } catch (err) {
      console.error(`ERROR  data/${entry.name}/${file} is not valid JSON: ${err.message}`);
      failed = true;
    }
  }
  if (entry.name === 'pages') continue; // pages are loaded by name, no list needed
  items.sort((a, b) => a.order - b.order || a.file.localeCompare(b.file));
  fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify({ files: items.map((i) => i.file) }, null, 2) + '\n');
  console.log(`data/${entry.name}: ${items.length} file(s)`);
}
if (failed) process.exit(1);
