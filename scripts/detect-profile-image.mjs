import { copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const generatedDir = path.join(root, 'src', 'generated');
const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const ignoreDirs = new Set(['node_modules', 'dist', '.git']);
const preferredNames = [/shruti/i, /profile/i, /portrait/i, /photo/i, /headshot/i];

function walk(dir, depth = 0) {
  if (depth > 3 || !existsSync(dir)) return [];

  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const absolutePath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (ignoreDirs.has(entry.name)) return [];
      return walk(absolutePath, depth + 1);
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!imageExtensions.has(ext)) return [];
    if (entry.name === 'profile-image.jpg') return [];
    if (entry.name === 'favicon.svg') return [];

    return [absolutePath];
  });
}

const candidates = walk(root).sort((a, b) => {
  const aName = path.basename(a);
  const bName = path.basename(b);
  const aScore = preferredNames.some((pattern) => pattern.test(aName)) ? 0 : 1;
  const bScore = preferredNames.some((pattern) => pattern.test(bName)) ? 0 : 1;
  return aScore - bScore || aName.localeCompare(bName);
});

mkdirSync(publicDir, { recursive: true });
mkdirSync(generatedDir, { recursive: true });

if (candidates.length > 0) {
  const source = candidates[0];
  const sourceExt = path.extname(source).toLowerCase() || '.jpg';
  const destination = path.join(publicDir, `profile-image${sourceExt}`);

  copyFileSync(source, destination);
  writeFileSync(
    path.join(generatedDir, 'profileImage.js'),
    `export const profileImage = "/profile-image${sourceExt}";\n`,
  );
  console.log(`Detected profile image: ${path.relative(root, source)}`);
} else {
  writeFileSync(path.join(generatedDir, 'profileImage.js'), 'export const profileImage = "";\n');
  console.log('No profile image detected. Using generated visual fallback.');
}
