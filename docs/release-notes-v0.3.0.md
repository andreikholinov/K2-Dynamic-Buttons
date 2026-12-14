# K2 Dynamic Buttons v0.3.0 — K2 Style Profile & Equal Width

This preview release introduces native-style integration with K2 Style Profiles and a responsive equal-width layout.

## What's new

- Fifth button style: **K2 Style Profile** (`buttonStyle: "k2"`).
- Inherits active profile tokens for colors, fonts, rounding and spacing, including hover, focus and disabled styling.
- Maps actions to Normal, Main, Quiet or Destructive roles with customizable `k2StyleMapping`.
- Configurable fallback when required profile tokens are missing.
- Equal-width buttons, enabled by default; responsive wrapping and corrected DataLabel width handling.
- Full configuration reference and interactive Configuration Builder with copyable settings.

## Installation / upgrade

Download the installation ZIP, extract it and replace the complete DataLabel script with the v0.3.0 TXT. Keep the original K2 dropdown and submission button. Reapply custom settings using the new full configuration object. Default appearance now uses K2 mode with equal widths and no icons.

## Compatibility

Style Profile inheritance and corrected layout were confirmed in K2 5.9.1 Runtime by the author. This remains a community preview using internal K2 client interfaces; validate in your environment. The submission lock is time-based and does not confirm workflow completion.

- [Configuration Builder](https://andreikholinov.github.io/K2-Dynamic-Buttons/demo/)
- [Configuration Reference](https://andreikholinov.github.io/K2-Dynamic-Buttons/docs/)
- [Repository](https://github.com/andreikholinov/K2-Dynamic-Buttons)

MIT licensed. No additional server components or workflow redesign required.
