# K2 Dynamic Buttons — Configuration Reference

**Version:** 0.3.0  
**Platform:** Nintex Automation (K2) SmartForms  
**Status:** Public preview; K2 Style Profile support and the corrected layout were verified by the author in K2 5.9.1; validate each deployment.

This reference describes the actual behavior of the v0.3.0 distribution. Use **Copy installation script** in the [Configuration Builder](../demo/index.html) to generate the complete DataLabel script with the current settings. Alternatively, edit the `config` object at the beginning of the existing DataLabel installation script. Keep all configuration keys present; this version does not merge an incomplete configuration with a separate default object. Examples below are replacements for individual properties, not standalone scripts. Keep comments and license text outside the DataLabel payload. The repository's MIT License remains a separate file.

## Default configuration

```javascript
const config = {
    markerName: "K2ActionButtons",
    submitButtonName: "ActionTask Button",
    autoSubmit: true,
    hideDropdown: true,
    hideSubmitButton: true,
    buttonStyle: "k2",
    alignment: "left",
    buttonSize: "medium",
    equalWidth: true,
    showIcons: false,
    theme: "auto",
    borderRadius: 8,
    gap: 10,
    confirmActions: [],
    showLoading: true,
    debug: true,
    refreshInterval: 500,
    submitDelay: 300,
    unlockDelay: 2500,
    actionStyles: {},
    k2StyleMapping: {
        Approve: "main", Accept: "main", Submit: "main",
        Reject: "destructive", Decline: "destructive",
        Rework: "quiet", Return: "quiet", Revise: "quiet", Cancel: "quiet",
        default: "normal"
    },
    k2FallbackStyle: "solid"
};
```

The release changes the version identifier only relative to the tested Beta 3 source. No template buttons or Style Profile GUIDs are needed. Keep the original K2 controls in the View.

## 1. Control binding and execution

| Parameter | Type / supported values | Default | Description |
|---|---|---|---|
| `markerName` | String; exact K2 DataLabel control name | `"K2ActionButtons"` | Locates a standard DataLabel by its runtime `name` attribute and DataLabel CSS class. The DataLabel must share a table cell with exactly one standard Drop-Down List. |
| `submitButtonName` | String; exact K2 Button control name | `"ActionTask Button"` | Identifies a unique original submission button within the same K2 View (`.panel`). Required for direct execution. Use the control name, not its displayed caption. |
| `autoSubmit` | Boolean: `true`, `false` | `true` | Selects the native action, verifies it and triggers the original button after `submitDelay`. If false, selects only; any existing Drop-Down List change rules may still execute. |
| `hideDropdown` | Boolean | `true` | Visually conceals the original Drop-Down List while retaining it in the DOM. Set false to inspect native selection. |
| `hideSubmitButton` | Boolean | `true` | Visually conceals the original submission button only when `autoSubmit` is true. When `autoSubmit` is false, the component does not hide the native submission button. |

The original controls must remain available to K2 rules. Do not independently hide them through K2 rules when expecting Dynamic Buttons to work: the component respects native visibility and enabled/read-only states detected by the current implementation. These checks are not an authorization mechanism.

## 2. Appearance and layout

| Parameter | Type / supported values | Default | Description |
|---|---|---|---|
| `buttonStyle` | String: `solid`, `outline`, `soft`, `minimal`, `k2` | `"k2"` | Selects the rendering mode. `k2` inherits the active K2 Style Profile if required tokens exist. |
| `alignment` | String: `left`, `center`, `right`, `stretch` | `"left"` | Aligns buttons relative to the DataLabel container. Stretch expands them across the available width; equal-width mode uses grid columns. |
| `buttonSize` | String: `small`, `medium`, `large` | `"medium"` | Sets font size and padding for the four custom styles. Ignored while K2 profile mode is active. |
| `equalWidth` | Boolean | `true` | Uses a responsive grid with equal-width columns. Measures the largest button, including its label, icon and padding. False restores natural widths in non-stretch desktop layouts. |
| `showIcons` | Boolean | `false` | Shows or hides action text icons, including custom icons. Loading indicators are controlled separately. |
| `theme` | String: `auto`, `light`, `dark` | `"auto"` | Controls custom-style colors. Auto checks supported ancestor theme markers or browser dark-mode preference. Does not recolor an active K2 Style Profile. |
| `borderRadius` | Non-negative number, CSS pixels | `8` | Sets corner rounding in custom styles; K2 mode uses `--button-rounding`. |
| `gap` | Non-negative number, CSS pixels | `10` | Sets horizontal and vertical spacing between buttons in all styles. |

### Button styles

| Value | Appearance |
|---|---|
| `solid` | Action-colored background and white text. |
| `outline` | Transparent background, action-colored border; text uses the theme-aware action ink. |
| `soft` | Light mode: action-colored translucent background; dark mode: common dark background. |
| `minimal` | Transparent background and no visible action-colored border. |
| `k2` | Uses CSS variables from the active K2 Style Profile and semantic K2 button roles. |

### Button sizes

| Value | Font size | Vertical / horizontal padding |
|---|---:|---:|
| `small` | 12 px | 6 / 12 px |
| `medium` | 14 px | 10 / 20 px |
| `large` | 16 px | 14 / 26 px |

In K2 mode, typography, padding and rounding are derived from available K2 tokens and the component's CSS, not from `buttonSize` or `borderRadius`. This is a token-based reproduction of native styling, not an actual native K2 Button control. Exact pixel parity is not guaranteed.

### Responsive behavior

Buttons wrap or use additional grid rows when container width is insufficient. At viewport widths of 480 px or less, buttons are displayed in a single full-width column. With `equalWidth: true`, widths are recalculated when rendered actions or measured typography change; a loading indicator may temporarily change measured width. With `alignment: "stretch"` and equal widths enabled, grid columns share the available width; an incomplete final row does not necessarily fill it.

## 3. Confirmation and progress

| Parameter | Type / supported values | Default | Description |
|---|---|---|---|
| `confirmActions` | Array of strings | `[]` | Names of actions that require confirmation via the browser's standard confirmation dialog. Exact display-label matching, case-insensitive. Empty array disables confirmation. |
| `showLoading` | Boolean | `true` | Displays a spinner on the selected action during the temporary execution lock; other buttons are disabled during the lock. False hides the spinner, not the lock. |

Example: `confirmActions: ["Reject", "Cancel"]`.

Confirmation also applies in selection-only mode. A cancelled confirmation prevents the component from selecting/submitting that action.

## 4. Diagnostics and timing

| Parameter | Type / recommended values | Default | Description |
|---|---|---|---|
| `debug` | Boolean | `true` | Enables informational console logging. Errors and the missing-profile warning can still be reported when false. |
| `refreshInterval` | Positive integer in milliseconds; suggested 250–1000 | `500` | Polling interval for detecting markers, available actions, native control states and layout changes. Avoid unnecessarily short intervals. |
| `submitDelay` | Non-negative integer in milliseconds; suggested starting point 300 | `300` | Delay after native action selection before triggering the original K2 submission button. Applies only when `autoSubmit` is true. |
| `unlockDelay` | Non-negative integer in milliseconds; suggested starting point 2500 | `2500` | Temporary lock duration after the native submission button is clicked. Applies to direct execution mode. |

Numeric recommendations are operational guidance, not enforced validation limits. The component does not await completion of K2 rules. Increasing a timeout does not guarantee rule completion or prevent duplicate submissions; verify slow operations, validation failures and retry scenarios in the target application. Server-side workflow state and permissions remain the source of truth.

## 5. Individual action appearance — `actionStyles`

**Type:** Object. **Default:** `{}`.

Keys are complete displayed workflow action names, matched case-insensitively. Each value is an object supporting these optional properties:

| Property | Type | Description |
|---|---|---|
| `color` | String; use six-digit hexadecimal `#RRGGBB` | Primary custom-style action color. Six-digit hex is necessary for the intended light Soft tint, which appends `18` as an alpha channel. |
| `darkColor` | CSS color string | Text color in dark mode for non-solid custom styles. Defaults to white when absent. |
| `icon` | String | Plain text symbol; an empty string suppresses the glyph. HTML and SVG are not interpreted. |

```javascript
actionStyles: {
    "Approve": { color: "#15803D", darkColor: "#86EFAC", icon: "✓" },
    "Request Information": { color: "#2563EB", darkColor: "#93C5FD", icon: "?" },
    "Escalate": { color: "#9333EA", darkColor: "#D8B4FE", icon: "↑" }
},
```

Built-in palette matching checks the complete label, then its first whitespace-separated word, then a neutral fallback. Custom overrides match the complete label only. `showIcons` must be true to display icons. In active K2 mode, `color` and `darkColor` do not override the profile; custom `icon` remains supported. These colors apply again when K2 fallback is used.

## 6. K2 Style Profile mapping — `k2StyleMapping`

**Type:** Object mapping action labels to style roles.

| Value | K2 button role | CSS token family |
|---|---|---|
| `normal` | Normal | `--button-*` |
| `main` | Main Action | `--primary-button-*` |
| `quiet` | Quiet Action | `--quiet-button-*` |
| `destructive` | Destructive Action | `--destructive-button-*` |

The component checks the complete displayed action label first, then its first whitespace-separated word, then the `default` entry. Matching is case-insensitive; use the lowercase key `default`. Unknown role values resolve to `normal`.

Default mapping: Approve/Accept/Submit → main; Reject/Decline → destructive; Rework/Return/Revise/Cancel → quiet; all other actions → normal.

```javascript
k2StyleMapping: {
    Approve: "main",
    Reject: "destructive",
    Rework: "quiet",
    "Send to Finance": "main",
    "Request Information": "normal",
    "Return to Initiator": "quiet",
    "Terminate Request": "destructive",
    default: "normal"
},
```

Mapping changes appearance only; it does not change workflow values, permissions or execution.

## 7. K2 fallback — `k2FallbackStyle`

**Type:** String. **Default:** `"solid"`. **Supported values:** `solid`, `outline`, `soft`, `minimal`.

When `buttonStyle: "k2"` is selected, the component checks whether all four button token families expose background, border and text color variables in the DataLabel scope (12 base variables). If any are missing, it uses the configured custom style and logs a warning. An invalid fallback value is replaced with `solid`. The fallback is not a guarantee of compatibility with every older K2 runtime; the native Drop-Down List widget interface is still required.

## 8. Configuration precedence

| Parameter or feature | Active K2 mode | Custom styles / K2 fallback |
|---|---|---|
| `k2StyleMapping` | Applied | Not applied |
| `actionStyles.color`, `actionStyles.darkColor` | Ignored | Applied |
| `actionStyles.icon`, `showIcons` | Applied | Applied |
| `buttonSize`, `borderRadius`, `theme` | Profile styling takes precedence | Applied |
| `alignment`, `gap`, `equalWidth` | Applied | Applied |
| Confirmation, loading, execution and native control visibility | Applied | Applied |

## 9. Example presets

Replace these individual entries in the complete configuration object.

**Corporate K2 profile**

```javascript
buttonStyle: "k2",
alignment: "left",
equalWidth: true,
showIcons: false,
confirmActions: ["Reject"],
```

**Modern custom appearance**

```javascript
buttonStyle: "soft",
alignment: "center",
buttonSize: "medium",
equalWidth: true,
showIcons: true,
borderRadius: 10,
gap: 12,
```

**Selection-only diagnostics**

```javascript
autoSubmit: false,
hideDropdown: false,
hideSubmitButton: false,
debug: true,
```

**Full-width action layout**

```javascript
buttonStyle: "outline",
alignment: "stretch",
buttonSize: "large",
equalWidth: true,
showIcons: true,
```

## 10. Additional configuration examples

**Destructive actions with confirmation**

```javascript
confirmActions: ["Reject", "Terminate Request"],
showLoading: true,
```

**Natural-width buttons and visible native controls**

```javascript
equalWidth: false,
hideDropdown: false,
hideSubmitButton: false,
```

**Profile fallback and custom colors**

```javascript
buttonStyle: "k2",
k2FallbackStyle: "outline",
showIcons: true,
actionStyles: {
    "Request Information": { color: "#2563EB", darkColor: "#93C5FD", icon: "?" }
},
```

**Quiet operation after testing**

```javascript
debug: false,
refreshInterval: 500,
submitDelay: 300,
unlockDelay: 2500,
```

See the [Configuration Builder](../demo/index.html) for a complete, ready-to-paste installation script or a standalone copyable configuration object, and [configuration recipes](../examples/configurations.md) for more examples.

## 11. Implementation notes

- Multiple DataLabel markers on a page share a single configuration in this version. Use one matching native dropdown per marker and an unambiguous submission button in the same View.
- The component uses internal K2 client-side widget interfaces. Validate compatibility after K2 upgrades or Fix Packs.
- K2 profile mode has been visually demonstrated on K2 5.9.1. The author confirmed the corrected equal-width layout in K2 5.9.1 Runtime (Beta 3, the functional baseline of v0.3.0). Full regression testing in each target application is still required.
- Keep configuration comments in this documentation, not the DataLabel expression.
