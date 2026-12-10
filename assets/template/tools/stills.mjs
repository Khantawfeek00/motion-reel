import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { ROOT, args } from './common.mjs';
import { ensureBrowser } from './browser.mjs';

const a = args();
const comp = a.comp || 'Main';
const outDir = path.resolve(a.out || 'stills');
const scale = Number(a.scale || 0.5);
const cols = Number(a.cols || 6);

const browserOptions = await ensureBrowser();
const serveUrl = await bundle({ entryPoint: path.join(ROOT, 'src/index.jsx') });
const composition = await selectComposition({ serveUrl, id: comp, ...browserOptions });

let frames = [];
if (a.frames) {
  frames = String(a.frames).split(',').map(Number);
} else {
  const step = Math.max(15, Math.floor(composition.durationInFrames / 12));
  for (let f = Math.floor(step / 2); f < composition.durationInFrames; f += step) {
    frames.push(f);
  }
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const frame of frames) {
  const out = path.join(outDir, `f-${String(frame).padStart(5, '0')}.png`);
  await renderStill({
    composition,
    serveUrl,
    frame: Math.min(composition.durationInFrames - 1, Math.max(0, frame)),
    output: out,
    scale,
    ...browserOptions,
  });
}

const rows = Math.ceil(frames.length / cols);
try {
  execSync(
    `ffmpeg -y -hide_banner -loglevel error -pattern_type glob -i "${outDir}/*.png" -vf "scale=360:-1,tile=${cols}x${rows}:padding=8:color=white" "${path.join(outDir, 'sheet.jpg')}"`,
    { stdio: 'inherit' }
  );
  console.log(`Wrote ${frames.length} stills + ${path.join(outDir, 'sheet.jpg')}`);
} catch {
  console.log(`Wrote ${frames.length} stills in ${outDir} (ffmpeg sheet skipped)`);
}
