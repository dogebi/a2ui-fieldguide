# A2UI Fieldguide implementation plan

## Goal
Create an original, complete learning page for the A2UI Overview article, covering its architecture and every step of the flight-booking example, then publish it as a GitHub Pages project site.

## Design tokens
- Palette: mist `#ebf0ed`, ink `#13212a`, deep slate `#1b2931`, teal `#0c746f`, rose `#8b2045`, rule `#c5d2d0`.
- Type: system sans for technical reading; Georgia/CJK serif for the large editorial title; monospace only for protocol names and code.
- Layout: editorial two-column opening with a custom pipeline drawing; persistent chapter index beside a sticky interactive scene; full-width protocol and implementation sections.
- Principles: borrow the Codex Video Atlas language selector, theme toggle, progress marker, diagram-first opening, and presentation mode. Keep the A2UI-specific visual signature in a green wire protocol trace and a runnable flight booking surface.

## Wireframe
```text
┌ brand + chapters + KO/CN + theme + present ┐
│ editorial hero + A2UI pipeline drawing      │
├ chapter rail ┬ selected explanation + demo  ┤
│ 01 catalog   │ original concepts + states    │
│ 02 skill     │ versioned message examples   │
│ ...          │ action loop + boundaries     │
└ sources and implementation links ───────────┘
```

## Content coverage
Explain catalog/schema, skill generation, domain tools and agent runtime, prompting, incremental compilation/validation, transport messages, v1.0 vs v0.9 differences, renderer/data binding, local state, user actions, static payloads, supported transports, SDK locations, and the source's flight example.

## Review before implementation
The reference's teal/editorial palette and bilingual navigation fit the requested style. The A2UI subject should not reuse video frames or generic cards; use an original protocol-flow diagram and a live booking surface instead. Keep the official source linked and paraphrase its explanations rather than reproducing its article text verbatim.
## 추가 범위
공식 홈의 소개, 사용 사례, 렌더러 생태계와 생성 UI 선택지를 요약한다. Docs 사이드바 메뉴 전체를 주제별 색인과 공식 링크로 추가하고, 기존 한국어·중국어 전환 및 반응형 스타일을 유지한다.

## Animation follow-up
Recreate the official masthead visual as a responsive local animation: one A2UI message fans out to TV, desktop, tablet, phone, and watch previews; rotate through order, spend-chart, and delivery-slot payloads; pause offscreen and honor reduced-motion settings.

## Content fidelity pass
Map each official homepage section in order, preserve its examples and comparison claims with original Korean/Chinese phrasing, and give every Docs sidebar card a topic-specific bilingual description. Keep official links for details and changing specifications.

## Intent stage interaction
Recreate the official `ic-stage` behavior as a local interactive preview: selecting PLAN, EXPLAIN, HOST, or FIX changes the user prompt and the corresponding A2UI surface in the Marigold Market stage.

## Travel A2UI Quickstart
Add a bilingual, in-page run guide with the three official launch modes, a coding-agent prompt, and the sample architecture. Verify mode switching locally and on GitHub Pages.
