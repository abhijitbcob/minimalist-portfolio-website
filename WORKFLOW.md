# Figma-to-frontend development workflow

The original Frontend Mentor starter and its assets remain in `starter-code/`; the supplied preview remains unchanged. The homepage, portfolio, project detail, and contact pages are implemented.

## Setup

Requires Node.js 20.9 or later and npm. Install dependencies with `npm ci` if needed, then start development with `npm run dev`. Do not run a local production build; the user runs it when needed.

The official Figma MCP server is `https://mcp.figma.com/mcp`. The connected Figma app and the standalone Codex CLI can have separate sign-ins. For a CLI session that needs authorization, run `codex mcp login figma` and follow the sign-in flow. The Figma file must also be shared with the authenticated account. Retrieve design context through Figma MCP before implementation.

## Visual comparisons

Use the available browser tools to compare implemented pages and components with the corresponding Figma frames at their desktop, tablet, and mobile sizes. Check interactions and keyboard access, fix meaningful differences, and document anything not verified. Keep any Figma exports in the private `visual-tests/figma-references/` directory and generated reports in `visual-reports/`; never use implementation screenshots as Figma references.

## Verify the environment

- Open the development server in a browser and check the implemented UI.
- `npm run test:smoke` runs the optional browser smoke test.

The ignore rules cover `.fig`, `.xd`, `.sketch`, the private reference directory, and generated reports. Keep any other premium exports in the private directory too; ignore rules do not protect files already tracked or prevent intentional forced adds.
