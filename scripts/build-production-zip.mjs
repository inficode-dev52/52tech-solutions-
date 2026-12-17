import fs from 'fs';
import path from 'path';
import JSZip from 'jszip';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const outZipPath = path.join(distDir, '52-tech-solutions-production.zip');

const EXCLUDED_NAMES = new Set([
  'node_modules',
  '.git',
  '.env',
  '.env.local',
  '.env.production',
  '52-tech-solutions-production.zip',
  '.aistudio',
]);

function addDirToZip(zipFolder, fsDir) {
  const entries = fs.readdirSync(fsDir, { withFileTypes: true });
  for (const entry of entries) {
    if (EXCLUDED_NAMES.has(entry.name)) continue;
    if (entry.name.startsWith('.env') && entry.name !== '.env.example') continue;

    const fullPath = path.join(fsDir, entry.name);
    if (entry.isDirectory()) {
      const subFolder = zipFolder.folder(entry.name);
      addDirToZip(subFolder, fullPath);
    } else if (entry.isFile()) {
      const content = fs.readFileSync(fullPath);
      zipFolder.file(entry.name, content);
    }
  }
}

async function main() {
  if (!fs.existsSync(distDir)) {
    throw new Error('dist/ directory missing. Run npm run build first.');
  }

  const zip = new JSZip();
  addDirToZip(zip, rootDir);

  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  });

  fs.writeFileSync(outZipPath, buffer);
  const sizeKb = (buffer.byteLength / 1024).toFixed(1);
  console.log(`Created production zip bundle at dist/52-tech-solutions-production.zip (${sizeKb} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
