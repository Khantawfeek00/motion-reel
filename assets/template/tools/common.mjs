import fs from 'fs';
import path from 'path';

export const ROOT = process.cwd();
export const CACHE = path.join(ROOT, '.cache');
fs.mkdirSync(CACHE, { recursive: true });

export const args = (argv = process.argv.slice(2)) => {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
      out[k] = v;
    } else {
      out._.push(a);
    }
  }
  return out;
};

export const walk = (dir) => {
  if (!fs.existsSync(dir)) return [];
  const res = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) res.push(...walk(p));
    else res.push(p);
  }
  return res;
};

export const newestMtime = () => {
  let max = 0;
  for (const d of ['src', 'public']) {
    for (const f of walk(path.join(ROOT, d))) {
      max = Math.max(max, fs.statSync(f).mtimeMs);
    }
  }
  return max;
};
