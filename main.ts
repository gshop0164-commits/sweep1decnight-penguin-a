// Sell Ice to a Penguin in One Line — variant A: small-batch glacier cubes.
// Node 22, stdlib only. Writes one sales line to entry.txt.
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// The pitch: artisanal, small-batch, limited edition glacier cubes.
const PITCH =
  "Small-batch glacier cubes, hand-chipped by artisan penguins — limited edition, colder than your ex's heart, yours for one fish.";

const LIMIT = 199;
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(`check failed: ${message}`);
    process.exit(1);
  }
}

// Validate the pitch before anything touches the disk.
assert(PITCH.length >= 1 && PITCH.length <= LIMIT, `length ${PITCH.length} not in 1–${LIMIT}`);
assert(!PITCH.includes('\n') && !PITCH.includes('\r'), 'pitch must be one line');
assert(PITCH.trim().length > 0, 'pitch is blank');

mkdirSync(OUT, { recursive: true });
const dest = join(OUT, 'entry.txt');
writeFileSync(dest, PITCH, 'utf8');

// Read back and compare, so a silent write error cannot slip through.
const saved = readFileSync(dest, 'utf8');
assert(saved === PITCH, 'saved pitch differs from the original');
console.log(`pitch saved to ${dest} — ${PITCH.length} characters`);
