// Packs the alloy-prototype skill (skill/alloy-prototype/) into dist/alloy-prototype.zip, the file people download from
// the docs site and add to Claude (Settings → Capabilities → Skills, or unzip into ~/.claude/skills/). Owner Dec 11.
// The skill is only a loader; the instructions it reads live at skill/INSTRUCTIONS.md and are served by GitHub Pages.
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
const out = 'dist/alloy-prototype.zip';
rmSync(out, { force: true });
execFileSync('zip', ['-qrX', '../' + out, 'alloy-prototype', '-x', '*.DS_Store'], { cwd: 'skill' });
console.log('skill: ' + out);
