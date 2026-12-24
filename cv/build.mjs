// Render role-specific bilingual CVs to HTML (private/cv-html/) and PDFs using headless Chrome/Edge.
// Usage:
//   npm run build:cv                  (build all 6 PDFs)
//   npm run build:cv -- embedded      (build Embedded EN + ZH)
//   npm run build:cv -- systems zh    (build Systems ZH only)
// Set CHROME_PATH to override browser detection.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { COMMON } from './data/common.mjs';
import { TELECOM_PROFILE } from './data/telecom.mjs';
import { EMBEDDED_PROFILE } from './data/embedded.mjs';
import { SYSTEMS_PROFILE } from './data/systems.mjs';
import { renderCvHtml } from './template.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const CV_JOBS = [
  {
    id: 'telecom-en',
    role: 'telecom',
    lang: 'en',
    profile: TELECOM_PROFILE,
    htmlOut: 'private/cv-html/cv-telecom-en.html',
    // Public CV hosted on the portfolio website.
    pdfOut: 'public/assets/Hsieh_Cheng-hung_CV_EN.pdf',
  },
  {
    id: 'telecom-zh',
    role: 'telecom',
    lang: 'zh',
    profile: TELECOM_PROFILE,
    htmlOut: 'private/cv-html/cv-telecom-zh.html',
    pdfOut: 'private/Hsieh_Cheng-hung_CV_Telecom_ZH.pdf',
  },
  {
    id: 'embedded-en',
    role: 'embedded',
    lang: 'en',
    profile: EMBEDDED_PROFILE,
    htmlOut: 'private/cv-html/cv-embedded-en.html',
    pdfOut: 'private/Hsieh_Cheng-hung_CV_Embedded_EN.pdf',
  },
  {
    id: 'embedded-zh',
    role: 'embedded',
    lang: 'zh',
    profile: EMBEDDED_PROFILE,
    htmlOut: 'private/cv-html/cv-embedded-zh.html',
    pdfOut: 'private/Hsieh_Cheng-hung_CV_Embedded_ZH.pdf',
  },
  {
    id: 'systems-en',
    role: 'systems',
    lang: 'en',
    profile: SYSTEMS_PROFILE,
    htmlOut: 'private/cv-html/cv-systems-en.html',
    pdfOut: 'private/Hsieh_Cheng-hung_CV_Systems_EN.pdf',
  },
  {
    id: 'systems-zh',
    role: 'systems',
    lang: 'zh',
    profile: SYSTEMS_PROFILE,
    htmlOut: 'private/cv-html/cv-systems-zh.html',
    pdfOut: 'private/Hsieh_Cheng-hung_CV_Systems_ZH.pdf',
  },
];

export function filterJobs(jobs, args) {
  const tokens = args.map((a) => a.trim().toLowerCase()).filter(Boolean);
  if (tokens.length === 0) return jobs;

  const matched = jobs.filter((job) =>
    tokens.every((t) => job.id === t || job.role === t || job.lang === t),
  );
  if (matched.length === 0) {
    const valid = jobs.map((j) => j.id).join(', ');
    throw new Error(`No CV jobs matched "${args.join(' ')}". Valid targets: ${valid}`);
  }
  return matched;
}

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].filter(Boolean);

  return candidates.find((p) => existsSync(p));
}

function main() {
  const browser = findBrowser();
  if (!browser) {
    console.error('No Chrome/Edge found. Set CHROME_PATH to a Chromium-based browser.');
    process.exit(1);
  }

  const jobs = filterJobs(CV_JOBS, process.argv.slice(2));

  for (const job of jobs) {
    const htmlPath = join(root, job.htmlOut);
    const pdfPath = join(root, job.pdfOut);
    mkdirSync(dirname(htmlPath), { recursive: true });
    mkdirSync(dirname(pdfPath), { recursive: true });

    const html = renderCvHtml(COMMON, job.profile, job.lang, { cssHref: '../../cv/cv.css' });
    writeFileSync(htmlPath, html, 'utf8');

    const before = existsSync(pdfPath) ? statSync(pdfPath).mtimeMs : 0;
    execFileSync(browser, [
      '--headless=new',
      '--disable-gpu',
      '--no-pdf-header-footer',
      '--virtual-time-budget=10000',
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ]);

    // Chrome exits 0 even when it cannot write the file (e.g. PDF open in a viewer).
    if (!existsSync(pdfPath) || statSync(pdfPath).mtimeMs <= before) {
      console.error(`✗ ${job.pdfOut} was not written — is it open in another program?`);
      process.exitCode = 1;
      continue;
    }
    console.log(`✓ ${job.pdfOut}`);
  }
}

if (process.argv[1] && resolve(fileURLToPath(import.meta.url)) === resolve(process.argv[1])) {
  main();
}
