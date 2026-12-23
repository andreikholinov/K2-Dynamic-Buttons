# K2 Dynamic Buttons

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Dynamic actions. Native K2 execution. Modern user experience.**

A client-side extension for Nintex Automation (K2) SmartForms, previously developed under the name **K2 Advanced Action Buttons**. It converts the workflow actions in an existing Drop-Down List into configurable action buttons, without changing the workflow definition or replacing the original submission rule.

**Release:** v0.3.0 · public preview · community/sample extension · not an official Nintex product or supported API.

[Configuration Builder](demo/index.html) · [Configuration Reference (web)](docs/index.html) · [Reference (Markdown)](docs/configuration-reference.md) · [Installation ZIP](dist/K2-Dynamic-Buttons-v0.3.0-Installation.zip) · [DataLabel script](dist/K2DynamicButtons-v0.3.0-DataLabel.txt) · [Configuration examples](examples/configurations.md) · [Changelog](CHANGELOG.md)

## Features

- Dynamic discovery of workflow actions; ignores blank options and rechecks availability before submission.
- Native K2 selection via `uiDropdown.SelectValueAtIndex()` and verification via `SelectedValue()`.
- Optional direct submission through the original K2 button; selection-only mode for testing.
- Five styles: Solid, Outline, Soft, Minimal and K2 Style Profile; semantic K2 roles and automatic custom-style fallback.
- Equal-width responsive layout (enabled by default), optional natural widths, three custom sizes and four alignments.
- K2 mode inherits active profile colors, typography, spacing and rounding via CSS variables; no template buttons required.
- Automatic English action colors and text icons; custom appearance overrides; light/dark/auto theme.
- Optional confirmation, loading spinner, temporary repeated-click lock and responsive wrapping.
- Polling for changes to actions and control state; basic disabled/read-only detection.
- No additional server installation, SmartObjects or external libraries. Uses the jQuery provided by K2.

## Installation

1. In K2 Designer, open a View that already contains a working workflow Action Drop-Down List and a standard Button that executes the selected action. Verify the native flow first.
2. Identify the original Button's **control name** (not caption). The default is `ActionTask Button`. The button must be uniquely named within the same `.panel` as the marker.
3. Add a DataLabel **in the same table cell as the Drop-Down List**, immediately after it. There must be exactly one Drop-Down List in that cell.

   | DataLabel property | Value |
   |---|---|
   | Name | `K2ActionButtons` |
   | Literal | Yes |
   | Sanitize HTML | No |
   | Visible | Yes |
   | Text / Expression | Entire installation script |

4. Open the [Configuration Builder](demo/index.html), choose the desired settings, and verify that `markerName` and `submitButtonName` exactly match the control names (case-sensitive). Click **Copy installation script** (or **Download installation script**) and paste the entire generated text, including its `<script>` tags, into the DataLabel Text or associated Expression. The [original default script](dist/K2DynamicButtons-v0.3.0-DataLabel.txt) is also available but does not include custom Builder settings. Use only trusted reviewed code; disabling HTML sanitization allows script execution.
5. For the first run, use the **Selection-only troubleshooting** preset or set `autoSubmit`, `hideDropdown`, and `hideSubmitButton` to `false` before exporting. Save/check in the View and Form as appropriate and open a test task in Runtime. Verify each generated button selects the correct native action. Existing change rules may still run.
6. Enable `autoSubmit: true` and test actual task submission, validation failures, confirmation cancellation and long-running rules on disposable tasks. Once verified, enable both hide settings. Do not remove the native controls or their rules.

## Configuration

For a configuration change, select the new preset or settings in the [Configuration Builder](demo/index.html), click **Copy installation script**, and replace the complete existing DataLabel script. Save/check in the View and Form as appropriate, then reload Runtime. Alternatively, use **Advanced: export configuration only** to replace just the existing `const config` block. The standalone JavaScript file contains the same implementation without script tags; server hosting is optional, not required for this release.

The default mode is `buttonStyle: "k2"`, `equalWidth: true`, `showIcons: false`. To keep the v0.2.0 visual appearance, select `buttonStyle: "solid"`, `equalWidth: false`, `showIcons: true`.

```javascript
buttonStyle: "k2",
alignment: "left",
equalWidth: true,
showIcons: false,
confirmActions: ["Reject"],
k2FallbackStyle: "solid",
```

These are property replacements inside the full configuration object, not a standalone script. See the [complete configuration reference](docs/configuration-reference.md) for all 22 properties, defaults, allowed values, precedence, examples and operational limitations. The [Configuration Builder](demo/index.html) exports a complete installation script with the selected settings, or the full `const config` block separately. It previews the actual distributed script with a simulated K2 widget and illustrative profile tokens.

## How it works

`DataLabel → same-cell select → uiDropdown.menuDataOptions → generated buttons → SelectValueAtIndex → verify SelectedValue → original Button.click() → existing K2 rules`

The script uses one global instance (`window.K2ActionButtons`); all markers share its configuration. `refresh()` triggers a scan and `destroy()` stops polling, clears pending timers, removes generated buttons and restores controls tracked by the extension. Reload the form after changing the embedded script.

## Compatibility and limitations

The author confirmed Style Profile inheritance and the Beta 3 layout correction in K2 5.9.1 Runtime. v0.3.0 preserves the Beta 3 functional code; only the version identifier changes. This is a community preview, not a compatibility certification for every K2 version or Fix Pack.

- Uses internal, undocumented K2 widget interfaces; retest after upgrades.
- A fixed delay is **not** a K2 rule completion signal. The spinner and click lock do not guarantee completion or exactly-once execution. Keep authorization and duplicate protection in the underlying application; test asynchronous change rules and validation carefully.
- Hidden native elements are visually clipped, not removed; their accessibility behavior and focus restoration need application-specific review. Custom visibility/disabled classes may not be detected.
- Multiple markers share settings; avoid multiple markers targeting the same native submission button.
- No standalone mock test proves real workflow behavior. Test on a non-production K2 environment before deployment.
- This sample must not be used to bypass platform authorization, security policies or required user confirmation.

## Troubleshooting

| Symptom | Check |
|---|---|
| No buttons | Literal/Sanitize HTML/Visible, exact marker name, same-cell placement, populated list |
| Disabled buttons | Native dropdown or button state, unique submission control name |
| Style has not changed | Export the complete script after changing settings; the original default TXT always uses K2 mode. Reload Runtime and inspect `window.K2ActionButtons?.config` in the console. |
| Wrong alignment | Available table cell width, `alignment`, `equalWidth`; narrow layouts wrap |
| K2 colors not applied | Confirm the active Style Profile exposes all required button tokens; check fallback warning |
| Syntax error in DataLabel | Copy entire TXT; avoid all comments in the DataLabel (K2 may strip line breaks) |
| Action not submitted | Enable debug, verify `autoSubmit`, control name, original K2 rule and current task |
| Long rule / validation issue | Return to selection-only mode and test native rule separately |

To uninstall, remove the DataLabel, save the View/Form and reload Runtime. Original controls remain in place.

## Upgrade from v0.2.x

Replace the entire DataLabel payload with the v0.3.0 TXT file, then reapply your settings using the full new configuration object. Do not copy the old object wholesale: it lacks the new options. Keep a backup of the working payload. Older distribution files are retained for existing links; use the versioned v0.3.0 files for new installations.

## Local demo and checks

From the repository root, run `python -m http.server 8000`, then open `http://localhost:8000/demo/`. The demo loads the actual distributed JS with a small mock widget, not a live K2 server. Run `node tests/check-release.cjs` to verify source syntax, flattened syntax and matching DataLabel packaging.

## License and attribution

K2 Dynamic Buttons is licensed under the [MIT License](LICENSE). Copyright (c) 2026 Andrey Kholinov.

Nintex and K2 are trademarks of their respective owners. This independent extension is not represented as officially endorsed or supported by Nintex. The MIT License applies to this project, not to the Nintex K2 platform or third-party software. The installation payload intentionally contains no license comments; keep the separate LICENSE file with distributed copies.
