# v0.3.0 verification

## Real K2 Runtime

The project author confirmed Style Profile inheritance and the corrected equal-width horizontal layout in K2 5.9.1 (Beta 3). v0.3.0 changes only the version identifier in the Beta 3 component. The earlier workflow action execution was confirmed in the original development tests; the final release has not been independently tested against a live K2 server. Application-specific regression testing remains necessary.

## Local checks

- PASS: Node source syntax and syntax with line breaks removed; exact DataLabel wrapper equivalence.
- PASS: Syntax checks for builder, data and mock scripts.
- PASS: Source equality to Beta 3 except version strings.
- PASS: Chromium: five styles; three illustrative profiles; missing-token fallback; equal and natural widths; dynamic extra actions; disabled task and disabled individual action; selection-only; mock direct submission; confirmation cancellation; control name binding; K2 mapping; invalid JSON handling; complete 22-key configuration; mobile layout; reference and home rendering. No uncaught page errors during these checks.

The environment blocked direct local file navigation; browser checks loaded local HTML, CSS and scripts inline in Chromium. This tests the actual distributed code but does not verify GitHub Pages deployment or clipboard permissions in the published site. No real workflow was connected. The GitHub Actions check runs the Node syntax and payload checks, not the local browser suite.

Remaining: publish via GitHub Desktop, confirm the Pages deployment, check the live site's links/download/clipboard and test production-specific rules, visibility, authorization, accessibility and long-running actions.
