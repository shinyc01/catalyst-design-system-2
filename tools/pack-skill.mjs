// Packs the skills people download from the docs site into dist/<skill>.zip (owner Dec 11): alloy-prototype builds a
// prototype, alloy-check checks one (tokens, components, accessibility, content). Add one to Claude: Settings →
// Capabilities → Skills, or unzip into ~/.claude/skills/. Each skill is only a loader; the instructions it reads
// (skill/INSTRUCTIONS.md, skill/CHECK.md) and the scripts (skill/scripts/) are served by GitHub Pages.
import { execFileSync } from 'node:child_process';
import { rmSync } from 'node:fs';
for (const name of ['alloy-prototype', 'alloy-check']) {
  const out = `dist/${name}.zip`;
  rmSync(out, { force: true });
  execFileSync('zip', ['-qrX', '../' + out, name, '-x', '*.DS_Store'], { cwd: 'skill' });
  console.log('skill: ' + out);
}
