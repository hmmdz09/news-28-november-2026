// Entry for make.fun "Sum up 28 November's world news in one image" (news-image-20261128).
// The front page is drawn as HTML with inline SVG in src/page.html and rendered once to
// entry.png at 1024x1024; this program copies that PNG to /output/entry.png.
// Node 22, standard library only, no network: both runs write the same bytes.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
