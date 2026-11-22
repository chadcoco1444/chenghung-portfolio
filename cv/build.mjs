// Render cv/cv-*.html to PDFs in public/assets using headless Chrome/Edge.
// Usage: npm run build:cv   (set CHROME_PATH to override browser detection)
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error('No Chrome/Edge found. Set CHROME_PATH to a Chromium-based browser.');
  process.exit(1);
}

const jobs = [
  ['cv/cv-en.html', 'public/assets/Hsieh_Cheng-hung_CV_EN.pdf'],
  // Chinese CV is for local use only: private/ is gitignored and not deployed.
  ['cv/cv-zh.html', 'private/Hsieh_Cheng-hung_CV_ZH.pdf'],
];

for (const [src, out] of jobs) {
  const target = join(root, out);
  const before = existsSync(target) ? statSync(target).mtimeMs : 0;
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=10000',
    `--print-to-pdf=${target}`,
    pathToFileURL(join(root, src)).href,
  ]);
  // Chrome exits 0 even when it cannot write the file (e.g. PDF open in a viewer).
  if (!existsSync(target) || statSync(target).mtimeMs <= before) {
    console.error(`✗ ${out} was not written — is it open in another program?`);
    process.exitCode = 1;
    continue;
  }
  console.log(`✓ ${out}`);
}
