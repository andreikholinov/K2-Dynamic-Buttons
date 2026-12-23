/* Builds the DataLabel payload from the distributed v0.3.0 template. */
(function (root) {
    "use strict";

    function configBlock(config) {
        return "const config = " + JSON.stringify(config, null, 4)
            .replace(/</g, "\\u003c")
            .replace(/\u2028/g, "\\u2028")
            .replace(/\u2029/g, "\\u2029") + ";";
    }

    function installationScript(template, config) {
        const text = String(template).replace(/\r\n/g, "\n").trim();
        const header = '<script>\n(function () {\n    "use strict";\n    ';
        const boundary = '\n    const prefix = "[K2 Action Buttons]";';
        if (!text.startsWith(header + "const config = {") ||
            !text.endsWith("\n</script>")) {
            throw new Error("Unexpected installation template format.");
        }
        const end = text.indexOf(boundary, header.length);
        if (end === -1 || !text.slice(header.length, end).endsWith("};")) {
            throw new Error("Installation template configuration not found.");
        }
        const block = configBlock(config).split("\n").join("\n    ");
        return text.slice(0, header.length) + block + text.slice(end) + "\n";
    }

    root.K2BuilderExport = { configBlock, installationScript };
})(typeof window !== "undefined" ? window : globalThis);
