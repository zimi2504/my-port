/**
 * Cross-platform headless Chromium renderer for the private resume PDF and OG image.
 * Usage:
 *   node scripts/render-chrome.mjs resume
 *   node scripts/render-chrome.mjs og
 */
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function findBrowser() {
  if (process.env.CHROME && fs.existsSync(process.env.CHROME)) {
    return process.env.CHROME;
  }

  const localAppData = process.env.LOCALAPPDATA ?? '';
  const programFiles = process.env.ProgramFiles ?? 'C:\\Program Files';
  const programFilesX86 = process.env['ProgramFiles(x86)'] ?? 'C:\\Program Files (x86)';

  const candidates =
    process.platform === 'win32'
      ? [
          path.join(programFiles, 'Google', 'Chrome', 'Application', 'chrome.exe'),
          path.join(programFilesX86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
          path.join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe'),
          path.join(programFilesX86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
          path.join(programFiles, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
        ]
      : process.platform === 'darwin'
        ? [
            '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
            '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
          ]
        : [
            '/usr/bin/google-chrome',
            '/usr/bin/chromium',
            '/usr/bin/chromium-browser',
            '/usr/bin/microsoft-edge',
          ];

  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    'Chrome or Edge not found. Set CHROME=/path/to/browser or print /resume from your browser.',
  );
}

async function renderWithBrowser(browserPath, browserArgs, outputPath) {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.rmSync(outputPath, { force: true });

  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'my-port-chrome-'));
  const child = spawn(
    browserPath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      `--user-data-dir=${profileDir}`,
      ...browserArgs,
    ],
    { stdio: 'ignore' },
  );

  try {
    const deadline = Date.now() + 30_000;
    let exited = false;
    child.once('exit', () => {
      exited = true;
    });

    while (Date.now() < deadline) {
      const ready = fs.existsSync(outputPath) && fs.statSync(outputPath).size > 0;
      if (ready && exited) break;
      if (ready) {
        // Wait briefly for the browser to flush and exit on its own before terminating.
        await new Promise((r) => setTimeout(r, 750));
        break;
      }
      if (exited) break;
      await new Promise((r) => setTimeout(r, 250));
    }

    if (!exited) {
      child.kill();
    }
  } finally {
    fs.rmSync(profileDir, { recursive: true, force: true });
  }

  if (!fs.existsSync(outputPath) || fs.statSync(outputPath).size === 0) {
    throw new Error(`Failed to generate ${path.relative(rootDir, outputPath)}.`);
  }
}

async function buildResumePdf(browserPath) {
  const outDir = path.join(rootDir, '.resume-build');
  const pdfPath = path.join(rootDir, 'private', 'Hazimi-Muhammad-Resume.pdf');

  try {
    const astroCli = path.join(rootDir, 'node_modules', 'astro', 'bin', 'astro.mjs');
    execFileSync(process.execPath, [astroCli, 'build', '--outDir', outDir], {
      cwd: rootDir,
      env: { ...process.env, SHOW_PHONE: 'true' },
      stdio: 'inherit',
    });

    const resumeHtml = pathToFileURL(path.join(outDir, 'resume', 'index.html')).href;
    await renderWithBrowser(
      browserPath,
      ['--no-pdf-header-footer', `--print-to-pdf=${pdfPath}`, resumeHtml],
      pdfPath,
    );
    console.log(`Created ${path.relative(rootDir, pdfPath)}`);
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
}

async function buildOgImage(browserPath) {
  const ogPath = path.join(rootDir, 'public', 'og.png');
  const ogHtml = pathToFileURL(path.join(rootDir, 'scripts', 'og-image.html')).href;

  await renderWithBrowser(
    browserPath,
    ['--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=4000', `--screenshot=${ogPath}`, ogHtml],
    ogPath,
  );
  console.log(`Created ${path.relative(rootDir, ogPath)}`);
}

const mode = process.argv[2];
if (mode !== 'resume' && mode !== 'og') {
  console.error('Usage: node scripts/render-chrome.mjs <resume|og>');
  process.exit(1);
}

const browserPath = findBrowser();
if (mode === 'resume') {
  await buildResumePdf(browserPath);
} else {
  await buildOgImage(browserPath);
}
