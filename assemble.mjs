// Without --audio a silent AAC track is added (some uploaders reject video-only files).
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { CACHE, args } from './common.mjs';

const a = args();
const out = path.resolve(a._[0] || 'out/reel.mp4');
const dir = path.join(CACHE, 'chunks');
const man = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
const keys = Object.keys(man.chunks).map(Number).sort((x, y) => x - y);
if (!keys.length) {
  console.error('No chunks found in .cache/chunks/manifest.json');
  process.exit(1);
}

fs.mkdirSync(path.dirname(out), { recursive: true });
const list = path.join(dir, 'concat.txt');
fs.writeFileSync(
  list,
  keys.map((k) => `file '${path.join(dir, man.chunks[k].file)}'`).join('\n')
);

const audio = a.audio
  ? `-i "${path.resolve(a.audio)}" -map 0:v -map 1:a -c:a aac -b:a 192k -shortest`
  : '-f lavfi -i anullsrc=r=48000:cl=stereo -map 0:v -map 1:a -c:a aac -b:a 128k -shortest';

execSync(
  `ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i "${list}" ${audio} -c:v copy -movflags +faststart "${out}"`,
  { stdio: 'inherit' }
);

const sheet = path.join(path.dirname(out), 'contact-sheet.jpg');
execSync(
  `ffmpeg -y -hide_banner -loglevel error -i "${out}" -vf "fps=0.5,scale=270:-1,tile=6x5:padding=6:color=white" -frames:v 1 "${sheet}"`,
  { stdio: 'inherit' }
);

console.log(`Assembled ${out} (${(fs.statSync(out).size / 1e6).toFixed(2)} MB) + ${sheet}`);
