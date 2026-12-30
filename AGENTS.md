# Project instructions

## Scope and preservation
- Preserve the original Frontend Mentor starter files and assets in `starter-code/`, along with the supplied preview. Use the original assets when implementing the design; do not overwrite or delete the originals.
- Do not run `npm run build` locally in any JavaScript project. The user will run it locally when needed. Hosted deployment and CI builds may run normally.
- Do not publish, commit, or share premium design files, private Figma reference screenshots, or generated visual reports.

## Figma-to-frontend workflow
- Always retrieve the relevant design context using Figma MCP before implementing or changing a design. Treat Figma as the source of truth; request access or a design link if it is unavailable rather than guessing.
- Follow exact design specifications, including typography, spacing, dimensions, colors, layout, responsive behavior, interaction states, and original assets. Pay attention to every UI detail.
- Build reusable, semantic, accessible React components. Preserve keyboard access, focus states, and appropriate text alternatives.
- Test desktop, tablet, and mobile layouts against the corresponding Figma frames and viewport dimensions.
- After each visual implementation, use available browser tools to compare it with the relevant Figma frames. Fix meaningful discrepancies or document what remains unverified.
- Playwright and Pixelmatch are optional; do not add visual-testing infrastructure unless it is useful and requested.
- Never claim pixel-perfect accuracy without verification. Report remaining discrepancies, assumptions, and any unverified layouts or states.
- Do not generate reference screenshots from the implementation. Keep Figma exports in `visual-tests/figma-references/` and reports in `visual-reports/`; both are private and ignored by Git.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
