import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { createRequire } from 'module';
import { ROOT } from './common.mjs';

const cfgPath = path.join(ROOT, '.browser.json');

export async function ensureBrowser() {
  if (fs.existsSync(cfgPath)) {
    const cached = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    if (cached.browserExecutable && fs.existsSync(cached.browserExecutable)) {
      return cached;
    }
  }

  const require = createRequire(path.resolve('package.json'));
  let executable = null;

  try {
    const { ensureBrowser: remotionEnsure } = await import('@remotion/renderer');
    await remotionEnsure();
    const cfg = { chromeMode: 'headless-shell' };
    fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2));
    return cfg;
  } catch {
    console.log('[browser] Remotion browser download unavailable; falling back to @sparticuz/chromium');
  }

  try {
    execSync('npm i @sparticuz/chromium --no-save --no-audit --no-fund --loglevel=error', { stdio: 'inherit' });
    const chromium = require('@sparticuz/chromium');
    executable = await chromium.executablePath();
  } catch (err) {
    console.error('[browser] Failed to install fallback chromium:', err.message);
    process.exit(1);
  }

  const cfg = { browserExecutable: executable, chromeMode: 'chrome-for-testing' };
  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2));
  return cfg;
}
