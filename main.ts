// Early Retirement — entry for u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d.
// The battery quits after its warning was scrolled past.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The submitted sentence, kept exactly as written.
const line = "I'm not dying at 12%; I'm retiring early, because you ignored my 20% warning like it was a terms-and-conditions update.";

// Re-check the kit gate at runtime so a bad edit fails here, not later.
const cap = 140;
if ([...line].length > cap || line.includes('\n')) {
  throw new Error(`line breaks the ${cap}-character one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
