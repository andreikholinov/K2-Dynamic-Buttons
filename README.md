# K2 Dynamic Buttons

**Dynamic actions. Native K2 execution. Modern user experience.**

A client-side extension for Nintex Automation (K2) SmartForms, previously developed under the name **K2 Advanced Action Buttons**. It converts the workflow actions in an existing Drop-Down List into configurable action buttons, without changing the workflow definition or replacing the original submission rule.

**Release:** v0.2.0 · community/sample extension · not an official Nintex product or supported API.

[Interactive demo](demo/index.html) · [Installation script](dist/K2AdvancedActionButtons-v0.2.0-DataLabel.txt) · [Configuration examples](examples/configurations.md) · [Changelog](CHANGELOG.md)

## Features

- Dynamic discovery of workflow actions; ignores blank options and rechecks availability before submission.
- Native K2 selection via `uiDropdown.SelectValueAtIndex()` and verification via `SelectedValue()`.
- Optional direct submission through the original K2 button; selection-only mode for testing.
- Solid, outline, soft and minimal styles; small, medium and large sizes; left, center, right and stretch alignment.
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

4. Copy the entire [DataLabel script](dist/K2AdvancedActionButtons-v0.2.0-DataLabel.txt), including its `<script>` tags, into the DataLabel Text or associated Expression. Adjust `submitButtonName` in the configuration if required. Use only trusted reviewed code; disabling HTML sanitization allows script execution.
5. For the first run, set `autoSubmit`, `hideDropdown`, and `hideSubmitButton` to `false`. Save/check in the View and Form as appropriate and open a test task in Runtime. Verify each generated button selects the correct native action. Existing change rules may still run.
6. Enable `autoSubmit: true` and test actual task submission, validation failures, confirmation cancellation and long-running rules on disposable tasks. Once verified, enable both hide settings. Do not remove the native controls or their rules.

## Configuration

Edit the `config` object at the top of the installation script. The standalone JavaScript file contains the same implementation without script tags; server hosting is optional, not required for this release.

| Key | Default | Meaning |
|---|---|---|
| `markerName` | `K2ActionButtons` | DataLabel control name |
| `submitButtonName` | `ActionTask Button` | Native submission control name |
| `autoSubmit` | `true` | Click original submission button after selection |
| `hideDropdown` | `true` | Visually clip native dropdown |
| `hideSubmitButton` | `true` | Visually clip native button in direct mode |
| `buttonStyle` | `solid` | solid / outline / soft / minimal |
| `alignment` | `left` | left / center / right / stretch |
| `buttonSize` | `medium` | small / medium / large |
| `showIcons` | `true` | Show text icons |
| `theme` | `auto` | auto / light / dark |
| `borderRadius` | `8` | Corner radius in px |
| `gap` | `10` | Button gap in px |
| `confirmActions` | `[]` | Case-insensitive action labels requiring browser confirmation |
| `showLoading` | `true` | Show spinner during temporary lock |
| `debug` | `true` | Console logging |
| `refreshInterval` | `500` | Polling interval (ms) |
| `submitDelay` | `300` | Delay between selection and native click (ms) |
| `unlockDelay` | `2500` | Delay after native click before unlocking (ms) |
| `actionStyles` | `{}` | Map of action names to color, darkColor and icon |

See [examples](examples/configurations.md) for copyable settings. Layout is relative to the marker's table cell, not the entire View. Use six-digit hex colors for soft styling. Auto theme uses CSS markers or OS/browser preference, not every K2 style profile.

## How it works

`DataLabel → same-cell select → uiDropdown.menuDataOptions → generated buttons → SelectValueAtIndex → verify SelectedValue → original Button.click() → existing K2 rules`

The script uses one global instance (`window.K2ActionButtons`); all markers share its configuration. `refresh()` triggers a scan and `destroy()` stops polling, clears pending timers, removes generated buttons and restores controls tracked by the extension. Reload the form after changing the embedded script.

## Compatibility and limitations

The original v0.2.0 was reported working in the author's K2 Runtime; diagnostic logs from development showed runtime resource version `5.1020.26118.1`. This is not a certification for a specific marketed K2 version or all Fix Packs. The source is preserved byte-for-byte in this repository.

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
| Wrong alignment | Available table cell width |
| Syntax error in DataLabel | Copy entire TXT; do not add `//` comments (K2 may strip line breaks) |
| Action not submitted | Enable debug, verify `autoSubmit`, control name, original K2 rule and current task |
| Long rule / validation issue | Return to selection-only mode and test native rule separately |

To uninstall, remove the DataLabel, save the View/Form and reload Runtime. Original controls remain in place.

## Local demo and checks

From the repository root, run `python -m http.server 8000`, then open `http://localhost:8000/demo/`. The demo loads the actual distributed JS with a small mock widget, not a live K2 server. Run `node tests/check-release.cjs` to verify source syntax, flattened syntax and matching DataLabel packaging.

## License and attribution

K2 Dynamic Buttons is licensed under the [MIT License](LICENSE). Copyright (c) 2026 Andrey Kholinov.

Nintex and K2 are trademarks of their respective owners. This independent extension is not represented as officially endorsed or supported by Nintex. The MIT License applies to this project, not to the Nintex K2 platform or third-party software.
