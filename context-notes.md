# Context notes

- Source: https://a2ui.org/concepts/overview/. The page's end-to-end flight example runs from catalog to user action, with both v1.0 and v0.9.1 protocol examples.
- Design reference: https://dogebi.github.io/codex-video-atlas/?lang=cn&chapter=11. Its local source at `D:\dev\codex-video-atlas` uses an editorial layout, KO/CN/JP/EN switch, theme and presentation controls, progress indicator, and custom SVG diagrams. This project will use KO/CN only and its own A2UI identity.
- Target path: `D:\dev\a2ui-fieldguide`.
- Target repo `dogebi/a2ui-fieldguide` does not exist. GitHub CLI is authenticated as `dogebi` with repo/workflow scopes.
- Keep the project dependency-free and deploy as a GitHub Pages project site at `https://dogebi.github.io/a2ui-fieldguide/`, preserving the existing root GitHub Pages site.
- Reconstruct the overview comprehensively in original explanatory language; do not copy the full source page verbatim.
- Implemented a bilingual single-page site with an original SVG architecture map, six-stage selector, v1.0/v0.9.1 wire-message switch, local theme/presentation controls, scroll progress, and interactive flight passenger/action demo.
- Verification so far: `node --check app.js` passed; all six local anchors resolve; official overview concepts and required protocol terms are present. Edge headless/CDP confirmed 390px viewport has no horizontal overflow; version switching and booking action payload worked. A real visual screenshot was reviewed.

- 2026-12-08 확장 작업: 사용자는 overview 외에 공식 홈 콘텐츠와 Docs 사이드바 메뉴 전체를 요청함. 홈 섹션에 목적별 사용 사례, 생성 UI 스펙트럼과 네이티브 렌더러 생태계를 추가함. Docs 메뉴는 Getting Started, Concepts, Guides/MCP, Ecosystem, v1.0 및 v0.9.1 Specifications 그룹으로 정리하고 각 항목을 공식 페이지에 연결함.
- 검증: node --check app.js, git diff --check, HTML 내부 앵커 검사 통과. Docs 카드 36개와 여섯 분류가 확인됨. Edge CDP에서 한국어/중국어 전환과 390px 모바일 폭을 확인했으며 가로 넘침 없음.
- Animation reference inspected on 2026-12-08: the official masthead streams a compact UI message, animates staggered packet paths into five device mockups, cycles among order/spend-chart/delivery-slot payloads, pauses when offscreen or hidden, and disables movement for prefers-reduced-motion. Recreate that interaction in local styling instead of importing Astro's generated CSS/runtime.
- Implemented a local responsive masthead visual with animated message packets and TV/desktop/tablet/phone/watch previews. It cycles through order, weekly spend chart, and delivery-slot states, pauses outside the viewport, and honors reduced-motion preferences. Edge checks observed all three states, offscreen pause, reduced-motion animation:none, and 390px width with no horizontal overflow. The existing architecture SVG was moved below the architecture cards so it remains available.
