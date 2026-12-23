'use strict';
const data=window.K2BuilderData, defaults=data.defaults;
const clone=x=>JSON.parse(JSON.stringify(x));
const fields={};
function add(group,key,label,type,values){const l=document.createElement('label');l.className=type==='checkbox'?'':'field';let input;if(type==='select'){input=document.createElement('select');values.forEach(x=>input.add(new Option(x==='k2'?'K2 Style Profile':x,x)));}else if(type==='json'){input=document.createElement('textarea');input.spellcheck=false;}else{input=document.createElement('input');input.type=type;if(type==='number'){input.min=key==='refreshInterval'?1:0;input.step=1;}}input.id=key;fields[key]={input,type};if(type==='checkbox'){l.append(input,document.createTextNode(' '+label));}else{l.append(document.createTextNode(label),input);}byId(group).append(l);input.addEventListener('change',()=>{byId('preset').value='';update();});}
add('appearance','buttonStyle','Button style','select',['k2','solid','outline','soft','minimal']);add('appearance','alignment','Alignment','select',['left','center','right','stretch']);add('appearance','buttonSize','Button size (custom styles)','select',['small','medium','large']);add('appearance','theme','Theme (custom styles)','select',['auto','light','dark']);add('appearance','borderRadius','Corner radius (px)','number');add('appearance','gap','Gap (px)','number');add('appearance','k2FallbackStyle','K2 fallback style','select',['solid','outline','soft','minimal']);
add('visualChecks','equalWidth','Equal width','checkbox');add('visualChecks','showIcons','Icons','checkbox');
for(const [k,l] of Object.entries({autoSubmit:'Auto-submit',hideDropdown:'Hide dropdown',hideSubmitButton:'Hide submit button',showLoading:'Loading spinner'}))add('executionChecks',k,l,'checkbox');add('interaction','confirmActions','Confirm actions (JSON array)','json');
add('runtime','markerName','DataLabel control name','text');add('runtime','submitButtonName','Native button name','text');add('runtime','refreshInterval','Refresh interval (ms)','number');add('runtime','submitDelay','Submit delay (ms)','number');add('runtime','unlockDelay','Unlock delay (ms)','number');add('runtime','debug','Debug logging','checkbox');add('advanced','actionStyles','Custom action styles (JSON)','json');add('advanced','k2StyleMapping','K2 style mapping (JSON)','json');
function load(c){for(const [k,{input,type}] of Object.entries(fields)){if(type==='checkbox')input.checked=c[k];else input.value=type==='json'?JSON.stringify(c[k],null,2):c[k];}}
function read(){const c=clone(defaults);for(const [k,{input,type}] of Object.entries(fields)){if(type==='checkbox')c[k]=input.checked;else if(type==='json'){try{c[k]=JSON.parse(input.value);}catch{throw Error(k+': invalid JSON');}}else if(type==='number'){if(input.value===''||!input.checkValidity()||!Number.isSafeInteger(Number(input.value)))throw Error(k+': enter a valid integer');c[k]=Number(input.value);}else c[k]=input.value;}
if(!c.markerName.trim()||!c.submitButtonName.trim())throw Error('Control names must not be empty.');if(!Array.isArray(c.confirmActions)||c.confirmActions.some(x=>typeof x!=='string'))throw Error('confirmActions must be an array of strings.');
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);if(!obj(c.actionStyles)||Object.values(c.actionStyles).some(x=>!obj(x)||Object.entries(x).some(([k,v])=>!['color','darkColor','icon'].includes(k)||typeof v!=='string'||(k==='color'&&!/^#[0-9a-f]{6}$/i.test(v))||(k==='darkColor'&&!CSS.supports('color',v)))))throw Error('actionStyles must map labels to objects containing color (#RRGGBB), darkColor or icon strings.');if(!obj(c.k2StyleMapping)||Object.values(c.k2StyleMapping).some(x=>!['normal','main','quiet','destructive'].includes(x)))throw Error('k2StyleMapping must map labels to normal, main, quiet or destructive.');return c;}
const profiles={purple:{primary:'#662c80',hover:'#8439a6',text:'#efefef',focus:'#ddc1ea',radius:'3px'},graphite:{primary:'#1d1f22',hover:'#34383e',text:'#b9b9b9',focus:'#7c848f',radius:'3px'},green:{primary:'#166453',hover:'#21806c',text:'#ffffff',focus:'#81c6b6',radius:'9px'}};
let tokens=[];
function setProfile(){const el=byId('preview');tokens.forEach(k=>el.style.removeProperty(k));tokens=[];const p=profiles[byId('profile').value];if(!p)return;const set=(k,v)=>{k='--'+k;el.style.setProperty(k,v);tokens.push(k);};const roles={button:['#b3b3b3','#999999','#141414'], 'primary-button':[p.primary,p.hover,p.text], 'quiet-button':['transparent','rgba(128,128,128,.2)','#808080'], 'destructive-button':['#b71c1c','#e03939','#fff']};for(const [role,[bg,hover,text]] of Object.entries(roles)){const border=role==='quiet-button'?'#808080':bg;for(const [suffix,value] of Object.entries({'background-color':bg,'border-color':border,'text-color':text,'hover-background-color':hover,'hover-border-color':role==='quiet-button'?border:hover,'hover-text-color':text,'focus-background-color':bg,'focus-border-color':p.focus,'focus-text-color':text}))set(role+'-'+suffix,value);}for(const [k,v] of Object.entries({'button-disabled-background-color':'#b3b3b3','button-disabled-border-color':'#b3b3b3','button-disabled-text-color':'#333333','quiet-button-disabled-background-color':'transparent','quiet-button-disabled-border-color':'#808080','quiet-button-disabled-text-color':'#808080','button-rounding':p.radius,'button-font-family':'system-ui, sans-serif','main-text-size':'14px','control-inset-vertical-spacing':'7px','control-inset-horizontal-spacing':'10px'}))set(k,v);}
let lastConfig='', lastScript='', currentConfig=null, template=null, templateError='';
function prepareExport(){
    lastScript='';
    byId('fullScript').value='';
    byId('copyScript').disabled=byId('saveScript').disabled=true;
    const status=byId('scriptStatus');
    if(!currentConfig){status.textContent='Correct the configuration errors to export a script.';return;}
    if(templateError){status.textContent=templateError;return;}
    if(!template){status.textContent='Loading installation template…';return;}
    try{
        lastScript=window.K2BuilderExport.installationScript(template,currentConfig);
        byId('fullScript').value=lastScript;
        byId('copyScript').disabled=byId('saveScript').disabled=false;
        status.textContent='Ready · '+(currentConfig.buttonStyle==='k2'?'K2 Style Profile':currentConfig.buttonStyle)+' · Current settings included';
    }catch(e){status.textContent='Cannot generate installation script: '+e.message;}
}
function downloadText(text,name){
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function update(){try{const c=read();byId('error').textContent='';byId('copy').disabled=byId('saveConfig').disabled=false;setProfile();populate();mock.options.disabled=byId('disabled').checked;native.disabled=mock.options.disabled;byId('nativeSubmit').setAttribute('aria-disabled',String(mock.options.disabled));byId('marker').setAttribute('name',c.markerName);byId('nativeSubmit').setAttribute('name',c.submitButtonName);byId('preview').classList.toggle('dark',c.theme==='dark'||(c.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches));Object.assign(window.K2ActionButtons.config,c);window.K2ActionButtons.refresh();currentConfig=c;lastConfig=window.K2BuilderExport.configBlock(c);byId('snippet').textContent=lastConfig;byId('copyStatus').textContent='';prepareExport();byId('modeStatus').textContent=(c.buttonStyle==='k2'?(byId('profile').value==='none'?'Fallback: '+c.k2FallbackStyle:'Active K2 profile tokens'):'Custom style: '+c.buttonStyle)+(c.autoSubmit?' · Direct execution':' · Selection only');}catch(e){byId('error').textContent=e.message;byId('copy').disabled=byId('saveConfig').disabled=true;currentConfig=null;lastConfig='';byId('snippet').textContent='';byId('copyStatus').textContent='';prepareExport();}}
data.presets.forEach((p,i)=>byId('preset').add(new Option(p.name,String(i))));byId('preset').onchange=()=>{const v=byId('preset').value;load(Object.assign(clone(defaults),v===''?{}:clone(data.presets[Number(v)].overrides)));update();};byId('defaults').onclick=()=>{byId('preset').value='';load(defaults);update();};for(const id of ['profile','actionsSet','disabled','disableReject'])byId(id).addEventListener('change',update);
byId('resetLog').onclick=()=>{count=0;byId('log').textContent='No action submitted.';};byId('copy').onclick=async()=>{try{await navigator.clipboard.writeText(lastConfig);byId('copyStatus').textContent='Configuration copied.';}catch{byId('copyStatus').textContent='Clipboard unavailable. Select the configuration text and copy manually.';}};byId('saveConfig').onclick=()=>{if(lastConfig)downloadText(lastConfig+'\n','K2DynamicButtons-config.txt');};
byId('copyScript').onclick=async()=>{
    if(!lastScript)return;
    const payload=lastScript;
    try{
        await navigator.clipboard.writeText(payload);
        if(payload===lastScript)byId('scriptStatus').textContent='Complete installation script copied. Paste it into your DataLabel.';
    }catch{
        if(payload!==lastScript)return;
        byId('scriptDetails').open=true;
        byId('fullScript').focus();byId('fullScript').select();
        byId('scriptStatus').textContent='Clipboard unavailable. Copy the selected script manually or use Download.';
    }
};
byId('saveScript').onclick=()=>{
    if(!lastScript)return;
    downloadText(lastScript,'K2DynamicButtons-v0.3.0-DataLabel-'+currentConfig.buttonStyle+'.txt');
    byId('scriptStatus').textContent='Complete installation script download requested.';
};
load(defaults);update();
fetch('../dist/K2DynamicButtons-v0.3.0-DataLabel.txt')
    .then(response=>{if(!response.ok)throw Error('HTTP '+response.status);return response.text();})
    .then(source=>{template=source;prepareExport();})
    .catch(()=>{templateError='Installation template unavailable. Reload the page or export the configuration only.';prepareExport();});
