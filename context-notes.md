# Context notes

- Source: https://a2ui.org/concepts/overview/. The page's end-to-end flight example runs from catalog to user action, with both v1.0 and v0.9.1 protocol examples.
- Design reference: https://dogebi.github.io/codex-video-atlas/?lang=cn&chapter=11. Its local source at `D:\dev\codex-video-atlas` uses an editorial layout, KO/CN/JP/EN switch, theme and presentation controls, progress indicator, and custom SVG diagrams. This project will use KO/CN only and its own A2UI identity.
- Target path: `D:\dev\a2ui-fieldguide`.
- Target repo `dogebi/a2ui-fieldguide` does not exist. GitHub CLI is authenticated as `dogebi` with repo/workflow scopes.
- Keep the project dependency-free and deploy as a GitHub Pages project site at `https://dogebi.github.io/a2ui-fieldguide/`, preserving the existing root GitHub Pages site.
- Reconstruct the overview comprehensively in original explanatory language; do not copy the full source page verbatim.
- Implemented a bilingual single-page site with an original SVG architecture map, six-stage selector, v1.0/v0.9.1 wire-message switch, local theme/presentation controls, scroll progress, and interactive flight passenger/action demo.
- Verification so far: `node --check app.js` passed; all six local anchors resolve; official overview concepts and required protocol terms are present. Edge headless/CDP confirmed 390px viewport has no horizontal overflow; version switching and booking action payload worked. A real visual screenshot was reviewed.
