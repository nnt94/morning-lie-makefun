// One Sentence: The Lie You Tell Yourself Every Morning
// make.fun entry: one single sentence, at most 240 characters, written to
// /output/entry.txt. Dependency-free and deterministic.
//
// The lie: reclassifying awake time as sleep. Standing by the kettle with
// eyes shut until it clicks off is not rest, but every morning it gets
// counted as sleep anyway. Concrete object (kettle), concrete sound (the
// click), no slogan, no second sentence.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Barefoot on the cold kitchen tiles, I keep my eyes shut until the kettle clicks off and tell myself that still counts as sleep.';

const MAX_CHARS = 240;

function validate(line: string): void {
  const fail = (why: string): never => {
    throw new Error(`entry line invalid: ${why}`);
  };

  if (line.length < 1 || line.length > MAX_CHARS) {
    fail(`length ${line.length} outside 1..${MAX_CHARS}`);
  }
  if (line.trim() !== line) fail('leading or trailing whitespace');
  if (/[\r\n]/.test(line)) fail('more than one line');
  if (!line.endsWith('.')) fail('must end with a full stop');

  // Single sentence: exactly one sentence-ending mark, at the end.
  const enders = line.match(/[.!?]/g) ?? [];
  if (enders.length !== 1) fail(`expected 1 sentence, found ${enders.length} end marks`);

  // Mechanism pieces must all be present: the object, the sound that ends
  // the moment, the shut eyes, and the lie itself.
  for (const piece of ['Barefoot', 'cold kitchen tiles', 'eyes shut', 'kettle clicks off', 'counts as sleep']) {
    if (!line.includes(piece)) fail(`missing mechanism piece: ${piece}`);
  }

  // Crowded motifs this entry deliberately avoids.
  for (const banned of ['five more minutes', 'productive', 'coffee']) {
    if (line.toLowerCase().includes(banned)) fail(`crowded motif present: ${banned}`);
  }
}

validate(LINE);

const outDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

console.log(LINE);
console.log(`chars: ${LINE.length}/${MAX_CHARS}`);
