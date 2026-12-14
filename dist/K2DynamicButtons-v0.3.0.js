(function () {
    "use strict";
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
    const prefix = "[K2 Action Buttons]";
    const palette = {
        approve: ["#16865B", "✓"], accept: ["#16865B", "✓"],
        reject: ["#C43D45", "✕"], decline: ["#C43D45", "✕"],
        rework: ["#94620B", "↶"], return: ["#94620B", "↶"],
        revise: ["#94620B", "↶"], submit: ["#8439A6", "→"],
        delegate: ["#3275BA", "→"], cancel: ["#64748B", "✕"],
        default: ["#64748B", "→"]
    };
    const hiddenClass = "k2ab-v2-hidden";
    const wideMarkerClass = "k2ab-v2-wide-marker";
    const states = new Map();
    let stopped = false;
    function log() { if (config.debug) console.log(prefix, ...arguments); }
    function installStyles() {
        if (document.getElementById("k2ab-v2-styles")) return;
        const style = document.createElement("style");
        style.id = "k2ab-v2-styles";
        style.textContent = [
            ".k2ab-v2-hidden{position:absolute!important;clip-path:inset(50%)!important;pointer-events:none!important;}",
            ".k2ab-v2-wide-marker{width:100%!important;max-width:100%!important;box-sizing:border-box!important;}",
            ".k2ab-v2{display:flex;flex-wrap:wrap;align-items:center;width:100%;box-sizing:border-box;padding:8px 0;}",
            ".k2ab-v2 button{display:inline-flex;justify-content:center;align-items:center;gap:8px;box-sizing:border-box;font-family:inherit;font-weight:600;cursor:pointer;border:1px solid transparent;line-height:1.3;transition:filter .15s,transform .15s;}",
            ".k2ab-v2 button:hover:not(:disabled){filter:brightness(1.12);transform:translateY(-1px);}",
            ".k2ab-v2 button:focus-visible{outline:2px solid #64748b;outline-offset:3px;}",
            ".k2ab-v2 button:disabled{opacity:.48;cursor:not-allowed;}",

            ".k2ab-v2 button.k2ab-profile{appearance:none;background-image:none;box-shadow:none;font-family:var(--button-font-family,inherit);font-size:var(--main-text-size,inherit);font-weight:400;line-height:normal;padding:var(--control-inset-vertical-spacing,0.7rem) var(--control-inset-horizontal-spacing,1rem);border:1px solid transparent;border-radius:var(--button-rounding,3px);min-width:48px;min-height:calc(var(--main-text-size,1em) + 2 * var(--control-inset-vertical-spacing,0.7rem));text-align:center;transition:color .15s linear,background-color .15s linear;}",
            ".k2ab-v2 button.k2ab-profile:hover:not(:disabled){filter:none;transform:none;transition-duration:0s;}",
            ".k2ab-v2 button.k2ab-profile:disabled{opacity:.5;cursor:default;pointer-events:none;box-shadow:none;}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"normal\"]{background-color:var(--button-background-color,var(--button-background-color));border-color:var(--button-border-color,var(--button-border-color));color:var(--button-text-color,var(--button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"normal\"]:focus:not(:disabled){background-color:var(--button-focus-background-color,var(--button-background-color));border-color:var(--button-focus-border-color,var(--button-border-color));color:var(--button-focus-text-color,var(--button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"normal\"]:hover:not(:disabled){background-color:var(--button-hover-background-color,var(--button-background-color));border-color:var(--button-hover-border-color,var(--button-border-color));color:var(--button-hover-text-color,var(--button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"normal\"]:hover:focus:not(:disabled){border-color:var(--button-focus-border-color,var(--button-border-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"normal\"]:focus-visible:not(:disabled){outline:2px solid var(--button-focus-border-color,currentColor);outline-offset:2px;}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"normal\"]:disabled{background-color:var(--button-disabled-background-color,var(--button-background-color));border-color:var(--button-disabled-border-color,var(--button-border-color));color:var(--button-disabled-text-color,var(--button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"main\"]{background-color:var(--primary-button-background-color,var(--primary-button-background-color));border-color:var(--primary-button-border-color,var(--primary-button-border-color));color:var(--primary-button-text-color,var(--primary-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"main\"]:focus:not(:disabled){background-color:var(--primary-button-focus-background-color,var(--primary-button-background-color));border-color:var(--primary-button-focus-border-color,var(--primary-button-border-color));color:var(--primary-button-focus-text-color,var(--primary-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"main\"]:hover:not(:disabled){background-color:var(--primary-button-hover-background-color,var(--primary-button-background-color));border-color:var(--primary-button-hover-border-color,var(--primary-button-border-color));color:var(--primary-button-hover-text-color,var(--primary-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"main\"]:hover:focus:not(:disabled){border-color:var(--primary-button-focus-border-color,var(--primary-button-border-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"main\"]:focus-visible:not(:disabled){outline:2px solid var(--primary-button-focus-border-color,currentColor);outline-offset:2px;}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"main\"]:disabled{background-color:var(--button-disabled-background-color,var(--button-background-color));border-color:var(--button-disabled-border-color,var(--button-border-color));color:var(--button-disabled-text-color,var(--button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"quiet\"]{background-color:var(--quiet-button-background-color,var(--quiet-button-background-color));border-color:var(--quiet-button-border-color,var(--quiet-button-border-color));color:var(--quiet-button-text-color,var(--quiet-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"quiet\"]:focus:not(:disabled){background-color:var(--quiet-button-focus-background-color,var(--quiet-button-background-color));border-color:var(--quiet-button-focus-border-color,var(--quiet-button-border-color));color:var(--quiet-button-focus-text-color,var(--quiet-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"quiet\"]:hover:not(:disabled){background-color:var(--quiet-button-hover-background-color,var(--quiet-button-background-color));border-color:var(--quiet-button-hover-border-color,var(--quiet-button-border-color));color:var(--quiet-button-hover-text-color,var(--quiet-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"quiet\"]:hover:focus:not(:disabled){border-color:var(--quiet-button-focus-border-color,var(--quiet-button-border-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"quiet\"]:focus-visible:not(:disabled){outline:2px solid var(--quiet-button-focus-border-color,currentColor);outline-offset:2px;}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"quiet\"]:disabled{background-color:var(--quiet-button-disabled-background-color,var(--quiet-button-background-color));border-color:var(--quiet-button-disabled-border-color,var(--quiet-button-border-color));color:var(--quiet-button-disabled-text-color,var(--quiet-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"destructive\"]{background-color:var(--destructive-button-background-color,var(--destructive-button-background-color));border-color:var(--destructive-button-border-color,var(--destructive-button-border-color));color:var(--destructive-button-text-color,var(--destructive-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"destructive\"]:focus:not(:disabled){background-color:var(--destructive-button-focus-background-color,var(--destructive-button-background-color));border-color:var(--destructive-button-focus-border-color,var(--destructive-button-border-color));color:var(--destructive-button-focus-text-color,var(--destructive-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"destructive\"]:hover:not(:disabled){background-color:var(--destructive-button-hover-background-color,var(--destructive-button-background-color));border-color:var(--destructive-button-hover-border-color,var(--destructive-button-border-color));color:var(--destructive-button-hover-text-color,var(--destructive-button-text-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"destructive\"]:hover:focus:not(:disabled){border-color:var(--destructive-button-focus-border-color,var(--destructive-button-border-color));}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"destructive\"]:focus-visible:not(:disabled){outline:2px solid var(--destructive-button-focus-border-color,currentColor);outline-offset:2px;}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"destructive\"]:disabled{background-color:var(--button-disabled-background-color,var(--button-background-color));border-color:var(--button-disabled-border-color,var(--button-border-color));color:var(--button-disabled-text-color,var(--button-text-color));}",
            "@media(prefers-reduced-motion:reduce){.k2ab-v2 button.k2ab-profile{transition:none;}}",
            ".k2ab-v2 button.k2ab-profile[data-k2-style=\"normal\"]:hover:focus:not(:disabled){background-color:var(--button-hover-focus-background-color,var(--button-hover-background-color));border-color:var(--button-hover-focus-border-color,var(--button-focus-border-color));}",
            ".k2ab-v2[data-equal-width=\"true\"] button{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere;}",
            ".k2ab-v2[data-equal-width=\"true\"] button span{min-width:0;overflow-wrap:anywhere;}" ,
            ".k2ab-v2 .k2ab-spin{flex-shrink:0;width:14px;height:14px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:k2ab-spin .7s linear infinite;}",
            "@keyframes k2ab-spin{to{transform:rotate(360deg);}}",
            "@media(max-width:480px){.k2ab-v2 button{flex:1 1 100%!important;}}",
            "@media(prefers-reduced-motion:reduce){.k2ab-v2 button{transition:none;}.k2ab-v2 .k2ab-spin{animation:none;}}"
        ].join("");
        document.head.appendChild(style);
    }
    function context(marker) {
        const cell = marker.closest(".editor-cell");
        if (!cell || !window.jQuery) return null;
        const selects = cell.querySelectorAll("select.input-control.runtime");
        if (selects.length !== 1) return null;
        const select = selects[0];
        const widget = jQuery(select).data("uiDropdown");
        const dropdown = document.getElementById(select.id.replace(/_DropDown$/, ""));
        if (!widget || !dropdown || typeof widget.SelectValueAtIndex !== "function" || typeof widget.SelectedValue !== "function") return null;
        const panel = marker.closest(".panel");
        const buttons = panel ? Array.from(panel.querySelectorAll("a[name],button[name]")).filter(b => b.getAttribute("name") === config.submitButtonName) : [];
        return {select, widget, dropdown, submit: buttons.length === 1 ? buttons[0] : null};
    }
    function items(widget) {
        if (!Array.isArray(widget.menuDataOptions)) return [];
        return widget.menuDataOptions.filter(x => x && x.value != null && String(x.value).trim() !== "" && String(x.text || "").trim() !== "" && Number.isInteger(Number(x.index))).map(x => ({index:Number(x.index),text:String(x.text),value:String(x.value),disabled:!!x.disabled && x.disabled !== "false"}));
    }
    function blocked(el) {
        return !el || el.disabled || el.hasAttribute("disabled") || !!el.closest('.disabled,.readonly,.read-only,[aria-disabled="true"],[aria-readonly="true"]');
    }
    function visible(el) {
        if (!el || !el.isConnected || !el.getClientRects().length) return false;
        for (let p = el; p; p = p.parentElement) {
            const cs = getComputedStyle(p);
            if (p.hidden || cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse" || Number(cs.opacity) === 0) return false;
        }
        return true;
    }
    function available(c) {
        const o = c.widget.options || {};
        return !o.disabled && !o.readonly && !o.readOnly && !blocked(c.select) && !blocked(c.dropdown) && visible(c.dropdown) && (!config.autoSubmit || (!blocked(c.submit) && visible(c.submit)));
    }
    function hide(el, state, yes) {
        if (!el) return;
        if (yes && !state.hidden.has(el)) {
            const nodes = [el, ...el.querySelectorAll("a,button,input,select,[tabindex]")];
            state.hidden.set(el, nodes.map(n => [n,n.getAttribute("tabindex")]));
            nodes.forEach(n => n.setAttribute("tabindex","-1"));
            el.classList.add(hiddenClass);
        } else if (!yes && state.hidden.has(el)) {
            el.classList.remove(hiddenClass);
            state.hidden.get(el).forEach(([n,v]) => { if (n.getAttribute("tabindex") === "-1") { if (v === null) n.removeAttribute("tabindex"); else n.setAttribute("tabindex",v); } });
            state.hidden.delete(el);
        }
    }
    function restore(state) { Array.from(state.hidden.keys()).forEach(el => hide(el,state,false)); }
    function darkMode(marker) {
        if (config.theme !== "auto") return config.theme === "dark";
        return !!marker.closest('[data-theme="dark"],.dark,.theme-dark') || !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    }
    function appearance(item, dark) {
        const key = item.text.trim().toLowerCase();
        const own = (obj,k) => Object.prototype.hasOwnProperty.call(obj,k);
        const base = own(palette,key) ? palette[key] : own(palette,key.split(/\s+/)[0]) ? palette[key.split(/\s+/)[0]] : palette.default;
        const customKey = Object.keys(config.actionStyles).find(k => k.toLowerCase() === key);
        const custom = customKey ? config.actionStyles[customKey] : {};
        const color = custom.color || base[0];
        const ink = dark ? (custom.darkColor || "#FFFFFF") : color;
        return {color, ink, icon: custom.icon == null ? base[1] : custom.icon};
    }
    function hasProfileTokens(marker) {
        const computed = getComputedStyle(marker);
        return ["button", "primary-button", "quiet-button", "destructive-button"].every(p =>
            ["background-color", "border-color", "text-color"].every(k =>
                computed.getPropertyValue("--" + p + "-" + k).trim() !== ""));
    }
    function k2Role(item) {
        const mapping = config.k2StyleMapping || {};
        const key = item.text.trim().toLowerCase();
        const keys = Object.keys(mapping);
        const exact = keys.find(k => k.toLowerCase() === key);
        const first = keys.find(k => k.toLowerCase() === key.split(/\s+/)[0]);
        const role = String(mapping[exact || first || "default"] || "normal").toLowerCase();
        return ["normal", "main", "quiet", "destructive"].includes(role) ? role : "normal";
    }
    function finish(state) { state.busy = false; state.active = null; state.signature = ""; scan(); }
    function execute(marker, state, item) {
        if (stopped || state.busy) return;
        let c = context(marker);
        if (!c || !available(c) || !visible(marker)) return;
        if (config.confirmActions.some(x => String(x).toLowerCase() === item.text.toLowerCase()) && !window.confirm("Are you sure you want to " + item.text + "?")) return;
        c = context(marker);
        if (!c || !available(c)) return;
        const matches = items(c.widget).filter(x => x.value === item.value && x.text === item.text && !x.disabled);
        if (matches.length !== 1) return;
        state.busy = true; state.active = item.value; state.signature = ""; render(marker,state);
        try {
            c.widget.SelectValueAtIndex(matches[0].index);
            if (String(c.widget.SelectedValue()) !== item.value) throw new Error("Selection verification failed");
            log("Selected:",item.value);
            if (!config.autoSubmit) { finish(state); return; }
            state.pending = setTimeout(function () {
                try {
                    const live = context(marker);
                    if (stopped || !live || live.widget !== c.widget || live.submit !== c.submit || !available(live) || !visible(marker) || String(live.widget.SelectedValue()) !== item.value || !items(live.widget).some(x => x.value === item.value && x.text === item.text && !x.disabled)) { log("Submission cancelled"); finish(state); return; }
                    log("Executing:",item.value);
                    live.submit.click();
                    state.unlock = setTimeout(() => finish(state),config.unlockDelay);
                } catch (e) { console.error(prefix,e); finish(state); }
            },config.submitDelay);
        } catch (e) { console.error(prefix,e); finish(state); }
    }
    function layoutButtons(box, state, rebuilt) {
        const buttons = Array.from(box.querySelectorAll("button"));
        if (!config.equalWidth || !buttons.length) {
            box.removeAttribute("data-equal-width");
            box.style.display = "flex";
            box.style.gridTemplateColumns = "";
            buttons.forEach(b => { b.style.width = ""; });
            state.widthKey = null;
            return;
        }
        box.dataset.equalWidth = "true";
        box.style.display = "grid";
        const style = getComputedStyle(buttons[0]);
        const key = [style.fontFamily,style.fontSize,style.fontWeight,style.fontStyle,style.letterSpacing,style.padding,style.borderWidth,document.fonts && document.fonts.status].join("|");
        if (rebuilt || state.widthKey !== key || !state.naturalWidth) {
            box.removeAttribute("data-equal-width");
            buttons.forEach(b => { b.style.width = "max-content"; });
            const natural = Math.max(...buttons.map(b => b.offsetWidth)) + 1;
            buttons.forEach(b => { b.style.width = "100%"; });
            box.dataset.equalWidth = "true";
            state.naturalWidth = natural;
            state.widthKey = key;
        }
        const width = box.clientWidth;
        const gap = parseFloat(getComputedStyle(box).columnGap) || 0;
        if (!width) return;
        const mobile = window.matchMedia && window.matchMedia("(max-width:480px)").matches;
        const preferred = Math.min(width, state.naturalWidth);
        const count = mobile ? 1 : Math.max(1, Math.min(buttons.length, Math.floor((width + gap) / (preferred + gap))));
        const fill = mobile || config.alignment === "stretch";
        const columns = "repeat(" + count + ",minmax(0," + (fill ? "1fr" : preferred + "px") + "))";
        if (box.style.gridTemplateColumns !== columns) box.style.gridTemplateColumns = columns;
    }
    function render(marker,state) {
        const c = context(marker);
        if (!c) { marker.classList.remove(wideMarkerClass); restore(state); if (state.container) state.container.remove(); state.container = null; return; }
        const list = items(c.widget);
        const shown = visible(marker) && visible(c.dropdown) && (!config.autoSubmit || visible(c.submit));
        const enabled = shown && available(c);
        if (!shown || !list.length) { marker.classList.remove(wideMarkerClass); restore(state); if (state.container) state.container.style.display = "none"; return; }
        marker.classList.toggle(wideMarkerClass, !!config.equalWidth);
        let box = state.container;
        if (!box || !marker.contains(box)) {
            box = document.createElement("span"); box.className = "k2ab-v2"; box.setAttribute("role","group"); box.setAttribute("aria-label","Workflow Actions"); marker.appendChild(box); state.container = box; state.signature = "";
        }
        box.style.display = config.equalWidth ? "grid" : "flex";
        box.style.gap = config.gap + "px";
        box.style.justifyContent = ({left:"flex-start",center:"center",right:"flex-end",stretch:"flex-start"})[config.alignment] || "flex-start";
        const dark = darkMode(marker);
        const useProfile = config.buttonStyle === "k2" && hasProfileTokens(marker);
        const fallback = ["solid","outline","soft","minimal"].includes(config.k2FallbackStyle) ? config.k2FallbackStyle : "solid";
        const visualStyle = config.buttonStyle === "k2" ? fallback : config.buttonStyle;
        if (config.buttonStyle === "k2" && !useProfile && !state.profileWarning) {
            console.warn(prefix,"K2 Style Profile tokens unavailable; using",fallback);
            state.profileWarning = true;
        }
        if (useProfile) state.profileWarning = false;
        const signature = JSON.stringify([list,enabled,state.busy,state.active,dark,useProfile,config]);
        const rebuilt = state.signature !== signature;
        if (rebuilt) {
            box.replaceChildren();
            list.forEach(item => {
                const a = appearance(item,dark);
                const b = document.createElement("button"); b.type="button"; b.disabled = !enabled || state.busy || item.disabled;
                b.style.flex=config.alignment === "stretch" ? "1 1 100px" : "0 0 auto";
                if (useProfile) {
                    b.classList.add("k2ab-profile");
                    b.dataset.k2Style = k2Role(item);
                } else {
                    b.style.borderRadius=config.borderRadius+"px";
                    b.style.padding=({small:"6px 12px",medium:"10px 20px",large:"14px 26px"})[config.buttonSize] || "10px 20px";
                    b.style.fontSize=config.buttonSize === "small" ? "12px" : config.buttonSize === "large" ? "16px" : "14px";
                    b.style.backgroundColor=visualStyle === "solid" ? a.color : visualStyle === "soft" ? (dark ? "#343B47" : "#F1F5F9") : "transparent";
                    if(visualStyle === "soft" && !dark) b.style.backgroundColor = a.color + "18";
                    b.style.color=visualStyle === "solid" ? "#FFFFFF" : a.ink;
                    if(visualStyle === "outline") b.style.borderColor=a.color;
                }
                if(state.busy && state.active === item.value && config.showLoading) { const spin=document.createElement("span"); spin.className="k2ab-spin"; spin.setAttribute("aria-hidden","true"); b.appendChild(spin); }
                else if(config.showIcons) { const icon=document.createElement("span"); icon.textContent=a.icon; icon.setAttribute("aria-hidden","true"); b.appendChild(icon); }
                const label=document.createElement("span"); label.textContent=item.text; b.appendChild(label);
                b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();execute(marker,state,item);}); box.appendChild(b);
            });
            box.setAttribute("aria-busy",String(state.busy)); state.signature=signature;
        }
        layoutButtons(box,state,rebuilt);
        const desired = new Set();
        if(config.hideDropdown) desired.add(c.dropdown);
        if(config.autoSubmit && config.hideSubmitButton && c.submit) desired.add(c.submit);
        Array.from(state.hidden.keys()).forEach(el=>{if(!desired.has(el))hide(el,state,false);});
        desired.forEach(el=>hide(el,state,true));
    }
    function dispose(state) { if(state.marker)state.marker.classList.remove(wideMarkerClass);clearTimeout(state.pending);clearTimeout(state.unlock);restore(state);if(state.container)state.container.remove(); }
    function scan() {
        if(stopped)return;
        const markers=Array.from(document.querySelectorAll("[name]" )).filter(m=>m.getAttribute("name")===config.markerName && m.classList.contains("SourceCode-Forms-Controls-Web-DataLabel"));
        states.forEach((s,m)=>{if(!markers.includes(m)){dispose(s);states.delete(m);}});
        markers.forEach(m=>{let s=states.get(m);if(!s){s={hidden:new Map(),busy:false,marker:m};states.set(m,s);}try{render(m,s);}catch(e){m.classList.remove(wideMarkerClass);restore(s);if(s.container)s.container.remove();s.container=null;console.error(prefix,e);}});
    }
    if(window.K2ActionButtons && typeof window.K2ActionButtons.destroy === "function")window.K2ActionButtons.destroy();
    ["K2ActionButtonsV01","K2ActionButtonsV011","K2ActionButtonsV012"].forEach(k=>{if(window[k])clearInterval(window[k].timer);});
    installStyles();
    const timer=setInterval(scan,config.refreshInterval);
    window.K2ActionButtons={version:"0.3.0",config,refresh:scan,destroy:function(){stopped=true;clearInterval(timer);states.forEach(dispose);states.clear();const style=document.getElementById("k2ab-v2-styles");if(style)style.remove();}};
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ if(!stopped){states.forEach(s=>{s.widthKey=null;});scan();} });
    scan();log("Initialized v0.3.0");
})();
