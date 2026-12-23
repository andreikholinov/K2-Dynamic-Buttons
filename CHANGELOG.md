# Changelog

## Configuration Builder update for v0.3.0
- Copy or download the complete DataLabel installation script with the current configuration, including script tags.
- Retain configuration-only export as an advanced option and clearly distinguish the original default script.
- Disable complete export if the template is unavailable or the settings are invalid; offer manual selection if clipboard access fails.
- Runtime engine and installation distributions are unchanged.

## v0.3.0 — K2 Style Profile & Equal Width (2026-12-14)
- Added `k2` rendering mode, native semantic role mapping and token-based custom-style fallback.
- Added equal-width responsive grid and corrected DataLabel width handling (Beta 3).
- Defaults now use K2 profile mode, equal widths and no text icons.
- Retains existing workflow action selection and submission mechanism.
- Added full configuration reference, example recipes and interactive Configuration Builder.
- Clean DataLabel and JS payloads; separate MIT LICENSE.
- Functional baseline: user-tested Beta 3; only version strings changed for this release.


## v0.2.1 — Licensing update
- Adopt MIT License for the project; no changes to the v0.2.0 JavaScript or DataLabel payload.

## v0.2.0 — publication package
- Preserves original user-tested v0.2.0 JavaScript and DataLabel payload unchanged.
- Adds README, configuration recipes, standalone mock demo and packaging checks.
- Original v0.2.0 introduced visual hiding, style variants, sizes, alignment, confirmation, theme and temporary execution state.

## v0.1.2
- Enabled native submission after verifying selected value; user confirmed task action worked.

## v0.1.1
- Removed line comments and inline SVG markup to avoid DataLabel parsing issues; user confirmed button rendering and selection.
