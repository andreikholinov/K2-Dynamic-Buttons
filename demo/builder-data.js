window.K2BuilderData = {
  "defaults": {
    "markerName": "K2ActionButtons",
    "submitButtonName": "ActionTask Button",
    "autoSubmit": true,
    "hideDropdown": true,
    "hideSubmitButton": true,
    "buttonStyle": "k2",
    "alignment": "left",
    "buttonSize": "medium",
    "equalWidth": true,
    "showIcons": false,
    "theme": "auto",
    "borderRadius": 8,
    "gap": 10,
    "confirmActions": [],
    "showLoading": true,
    "debug": true,
    "refreshInterval": 500,
    "submitDelay": 300,
    "unlockDelay": 2500,
    "actionStyles": {},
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
      "default": "normal"
    },
    "k2FallbackStyle": "solid"
  },
  "presets": [
    {
      "name": "Native K2 profile",
      "overrides": {
        "buttonStyle": "k2",
        "equalWidth": true,
        "showIcons": false
      }
    },
    {
      "name": "Classic v0.2.x appearance",
      "overrides": {
        "buttonStyle": "solid",
        "equalWidth": false,
        "showIcons": true
      }
    },
    {
      "name": "Modern soft",
      "overrides": {
        "buttonStyle": "soft",
        "alignment": "center",
        "theme": "light",
        "showIcons": true,
        "borderRadius": 10,
        "gap": 12
      }
    },
    {
      "name": "Outline corporate",
      "overrides": {
        "buttonStyle": "outline",
        "alignment": "right",
        "showIcons": false,
        "borderRadius": 4
      }
    },
    {
      "name": "Minimal toolbar",
      "overrides": {
        "buttonStyle": "minimal",
        "alignment": "left",
        "showIcons": true
      }
    },
    {
      "name": "Mobile / stretch",
      "overrides": {
        "buttonStyle": "solid",
        "alignment": "stretch",
        "buttonSize": "large",
        "showIcons": true
      }
    },
    {
      "name": "Selection-only troubleshooting",
      "overrides": {
        "autoSubmit": false,
        "hideDropdown": false,
        "hideSubmitButton": false,
        "debug": true
      }
    },
    {
      "name": "Confirmation for Reject",
      "overrides": {
        "confirmActions": [
          "Reject",
          "Terminate Request"
        ]
      }
    },
    {
      "name": "Custom role mapping",
      "overrides": {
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
        }
      }
    },
    {
      "name": "Custom colors and icons",
      "overrides": {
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
        }
      }
    },
    {
      "name": "Profile fallback",
      "overrides": {
        "k2FallbackStyle": "outline",
        "showIcons": true
      }
    }
  ]
};
