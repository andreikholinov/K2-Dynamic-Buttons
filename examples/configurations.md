# Configuration recipes

Replace the corresponding keys inside the existing `config` object at the top of the DataLabel script; these are fragments, not standalone scripts.

## Safe initial test
```js
autoSubmit: false,
hideDropdown: false,
hideSubmitButton: false,
debug: true,
```

## Modern soft buttons
```js
buttonStyle: "soft",
alignment: "left",
buttonSize: "medium",
showIcons: true,
confirmActions: ["Reject"],
```

## Enterprise outline
```js
buttonStyle: "outline",
alignment: "right",
buttonSize: "medium",
showIcons: false,
borderRadius: 4,
```

## Custom workflow actions
```js
actionStyles: {
    "Request Information": { color: "#2563EB", darkColor: "#93C5FD", icon: "?" },
    "Escalate": { color: "#9333EA", darkColor: "#D8B4FE", icon: "↑" }
},
```

## Large stretch layout
```js
buttonStyle: "solid",
alignment: "stretch",
buttonSize: "large",
gap: 12,
```
