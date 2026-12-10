import fs from 'fs';
import path from 'path';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { CACHE, ROOT, args } from './common.mjs';
import { ensureBrowser } from './browser.mjs';

const a = args();
const comp = a.comp || 'Main';
const chunk = Number(a.chunk || 150);
const budget = Number(a.budget || 200) * 1000;
const chunksDir = path.join(CACHE, 'chunks');
fs.mkdirSync(chunksDir, { recursive: true });

const manifestPath = path.join(chunksDir, 'manifest.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : { chunks: {} };

if (a.invalidate) {
  const [from, to] = String(a.invalidate).split('-').map(Number);
  for (const [k, v] of Object.entries(manifest.chunks)) {
    const idx = Number(k);
    const s = idx * chunk;
    const e = s + chunk - 1;
    if (e >= from && s <= to) {
      delete manifest.chunks[k];
      const f = path.join(chunksDir, `chunk-${String(idx).padStart(4, '0')}.mp4`);
      if (fs.existsSync(f)) fs.unlinkSync(f);
    }
  }
}

const browserOptions = await ensureBrowser();
const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src/index.jsx') });
const composition = await selectComposition({ serveUrl, id: comp, ...browserOptions });
const total = composition.durationInFrames;
const n = Math.ceil(total / chunk);
const t0 = Date.now();

for (let i = 0; i < n; i++) {
  if (manifest.chunks[i]) continue;
  const start = i * chunk;
  const end = Math.min(total - 1, start + chunk - 1);
  const out = path.join(chunksDir, `chunk-${String(i).padStart(4, '0')}.mp4`);
  const elapsed = Date.now() - t0;
  if (i > 0 && elapsed > budget) {
    console.log(`Budget reached (${Math.round(elapsed / 1000)}s). Re-run node tools/render.mjs to continue.`);
    process.exit(0);
  }
  console.log(`Rendering chunk ${i + 1}/${n} (frames ${start}-${end})...`);
  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    outputLocation: out,
    frameRange: [start, end],
    ...browserOptions,
  });
  manifest.chunks[i] = { start, end, file: path.basename(out) };
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
}

console.log('ALL_CHUNKS_DONE');
