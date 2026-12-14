# Configuration recipes

All snippets replace individual entries inside the full `config` object. Do not remove unrelated entries. Use the [builder](../demo/index.html) for a complete object and the [reference](../docs/configuration-reference.md) for details.

## Native K2 profile

```javascript
    "buttonStyle": "k2",
    "equalWidth": true,
    "showIcons": false,
```

## Classic v0.2.x appearance

```javascript
    "buttonStyle": "solid",
    "equalWidth": false,
    "showIcons": true,
```

## Modern soft

```javascript
    "buttonStyle": "soft",
    "alignment": "center",
    "theme": "light",
    "showIcons": true,
    "borderRadius": 10,
    "gap": 12,
```

## Outline corporate

```javascript
    "buttonStyle": "outline",
    "alignment": "right",
    "showIcons": false,
    "borderRadius": 4,
```

## Minimal toolbar

```javascript
    "buttonStyle": "minimal",
    "alignment": "left",
    "showIcons": true,
```

## Mobile / stretch

```javascript
    "buttonStyle": "solid",
    "alignment": "stretch",
    "buttonSize": "large",
    "showIcons": true,
```

## Selection-only troubleshooting

```javascript
    "autoSubmit": false,
    "hideDropdown": false,
    "hideSubmitButton": false,
    "debug": true,
```

## Confirmation for Reject

```javascript
    "confirmActions": [
        "Reject",
        "Terminate Request"
    ],
```

## Custom role mapping

```javascript
    "k2StyleMapping": {
        "Approve": "main",
        "Accept": "main",
        "Submit": "main",
        "Reject": "destructive",
        "Decline": "destructive",
        "Rework": "quiet",
        "Return": "quiet",
        "Revise": "quiet",
        "Cancel": "quiet",
        "default": "normal",
        "Request Information": "normal",
        "Send to Finance": "main",
        "Terminate Request": "destructive"
    },
```

## Custom colors and icons

```javascript
    "buttonStyle": "soft",
    "showIcons": true,
    "actionStyles": {
        "Request Information": {
            "color": "#2563EB",
            "darkColor": "#93C5FD",
            "icon": "?"
        },
        "Escalate": {
            "color": "#9333EA",
            "darkColor": "#D8B4FE",
            "icon": "↑"
        }
    },
```

## Profile fallback

```javascript
    "k2FallbackStyle": "outline",
    "showIcons": true,
```

