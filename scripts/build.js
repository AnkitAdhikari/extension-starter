import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function mergeManifests(basePath, overridePath, outputPath) {
  const base = JSON.parse(fs.readFileSync(basePath, 'utf8'));
  const override = JSON.parse(fs.readFileSync(overridePath, 'utf8'));
  const merged = { ...base, ...override };

  // Sync version from package.json
  const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
  merged.version = packageJson.version;

  fs.writeFileSync(outputPath, JSON.stringify(merged, null, 2));
}

const args = process.argv.slice(2);
if (args.length !== 1) {
  console.error('Usage: node scripts/build.js <chrome|firefox>');
  process.exit(1);
}

const target = args[0];
const baseManifest = path.join(__dirname, '..', 'manifest', 'base.json');
const targetManifest = path.join(__dirname, '..', 'manifest', `${target}.json`);
const outputManifest = path.join(__dirname, '..', 'dist', 'manifest.json');

// Ensure dist exists
if (!fs.existsSync(path.dirname(outputManifest))) {
  fs.mkdirSync(path.dirname(outputManifest), { recursive: true });
}

// Copy base.json to dist/manifest.json first
fs.copyFileSync(baseManifest, outputManifest);

// Then merge the target override
mergeManifests(outputManifest, targetManifest, outputManifest);

console.log(`Manifest for ${target} built successfully.`);