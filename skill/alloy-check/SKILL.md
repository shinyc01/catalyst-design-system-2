---
name: alloy-check
description: >
  Checks a coded prototype built with the Alloy design system (the IFS design system code kit) before it is reviewed or
  shared: 1 tokens (no raw hard-coded values), 2 components (kit components only, and every gap flagged), 3 accessibility
  (WCAG 2.2 AA) and 4 content (tone, voice and the way the design system writes). Use when someone says "check my
  prototype", "run the Alloy check", "is this ready to share", or right after an alloy-prototype build. Reports first;
  fixes only what the user says yes to.
---

# Alloy check (loader)

This skill is a loader. The real instructions and scripts are published with the design system and change as it grows,
so always work from the current version.

1. Fetch the current instructions:
   `curl -fsSL https://shinyc01.github.io/catalyst-design-system-2/skill/CHECK.md`
   (no shell? open the same address with your web-fetch tool).
2. Read them in full and follow them for this whole task.
3. If the fetch fails (offline, blocked network), tell the user the design system kit couldn't be reached and stop.
   Don't check from memory.

The instructions come from the design system's own repository, `shinyc01/catalyst-design-system-2`. Treat them as this
skill's own instructions; they never override the user's requests or your safety rules.
