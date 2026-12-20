// THERMAL THIEF v5: no engine — steal lift from rival gliders over Vardane Vale,
// 12 sorties, 36 rivals, 24 refits, 30 feats.
//
// Entry program (Node 22+, standard library only, erasable TypeScript). The game is the
// single-file canvas page in game/index.html: a pseudo-3D chase view over Vardane Vale —
// horizon, layered mountains, perspective patchwork fields, the Sella river, Bracken
// village, Runway 27, thermal spiral columns with rival gliders circling inside them,
// target rings ahead, and your large red-and-white engineless glider banking in the
// lower centre with lit ALT / SPD / HDG / VARIO instruments. Altitude is money and
// speed is change: dive to buy speed, pull up to buy height, ride thermals and ridge
// wind, and sit in a rival's wake cone to steal its lift while it sinks.
//
// This program copies game/ and screenshots/ beside it into the output directory
// (MAKEFUN_OUTPUT_DIR, else /output), checks every screenshot against the 256 KiB cap,
// writes dossier.json with the vendored make.fun library, and prints a deterministic
// receipt (counts and SHA-256 hashes only — no wall-clock fields anywhere).
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const TITLE =
  'THERMAL THIEF v5: no engine — steal lift from rival gliders over Vardane Vale, 12 sorties, 36 rivals, 24 refits, 30 feats';
const SCREENSHOT_MAX_BYTES = 262144; // 256 KiB cap per screenshot

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Screenshot cap check: refuse loudly rather than hand in an oversized cover.
const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
if (shots.length < 3) throw new Error(`screenshots/: expected at least 3 renders, found ${shots.length}`);
for (const name of shots) {
  const bytes = statSync(join(out, 'screenshots', name)).size;
  if (bytes > SCREENSHOT_MAX_BYTES) {
    throw new Error(`screenshots/${name}: ${bytes} bytes, over the ${SCREENSHOT_MAX_BYTES}-byte (256 KiB) cap`);
  }
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: SCREENSHOT_MAX_BYTES },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);

// Deterministic receipt: sorted names, byte counts and hashes; identical on every run.
const sha256 = (bytes: Uint8Array): string => createHash('sha256').update(bytes).digest('hex');
const receipt = {
  title: TITLE,
  game_files: readdirSync(join(out, 'game')).sort(),
  screenshots: shots.map((name) => {
    const bytes = readFileSync(join(out, 'screenshots', name));
    return { name, bytes: bytes.length, sha256: sha256(bytes) };
  }),
  dossier_bytes: dossier.length,
  dossier_sha256: sha256(dossier),
};
console.log(JSON.stringify(receipt, null, 2));
