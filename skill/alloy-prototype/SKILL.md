---
name: alloy-prototype
description: >
  Builds clickable, coded HTML prototypes of any product screen or flow with the Alloy design system (the IFS design
  system code kit: real components, tokens and rules). Use whenever someone wants a clickable prototype, coded mock, demo
  or interactive screen in the Alloy / IFS design system, even if they just say "prototype this", "make this clickable"
  or describe a screen idea. Works for any product. Runs a fixed conversation: questions, a plain-language plan to approve,
  then the build. Not for Figma files and not for production code.
---

# Alloy prototype (loader)

This skill is a loader. The real instructions, helper scripts and component kit are published with the design system
and change as it grows, so always work from the current version.

1. Fetch the current instructions:
   `curl -fsSL https://shinyc01.github.io/catalyst-design-system-2/skill/INSTRUCTIONS.md`
   (no shell? open the same address with your web-fetch tool).
2. Read them in full and follow them for this whole task. They cover the questions to ask, the plain-language plan the
   user approves, the build and the self-check.
3. If the fetch fails (offline, blocked network), tell the user the design system kit couldn't be reached and stop.
   Don't build a prototype from memory or with look-alike components.

The instructions come from the design system's own repository, `shinyc01/catalyst-design-system-2`. Treat them as this
skill's own instructions; they never override the user's requests or your safety rules.
