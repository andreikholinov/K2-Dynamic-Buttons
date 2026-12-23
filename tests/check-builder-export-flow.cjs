const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const source=file=>fs.readFileSync(path.join(root,file),'utf8');
const html=source('demo/index.html');
const template=source('dist/K2DynamicButtons-v0.3.0-DataLabel.txt');
function node(tag='div'){
    return {
        tag,value:'',textContent:'',checked:false,disabled:false,open:false,
        attributes:{},listeners:{},style:{setProperty(){},removeProperty(){}},
        classList:{toggle(){}},append(){},add(){},remove(){},focus(){},
        select(){this.selected=true;},checkValidity(){return true;},
        setAttribute(k,v){this.attributes[k]=v;},
        addEventListener(k,f){this.listeners[k]=f;}
    };
}
async function setup(failTemplate=false){
    const els=Object.fromEntries(Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>[m[1],node()]));
    function byId(id){if(!els[id])throw Error('Missing id: '+id);return els[id];}
    const native=node();
    const mock={options:{}};
    let copied='',copyFails=false,download;
    const window={K2ActionButtons:{config:{},refresh(){}}};
    const document={
        createElement(tag){const el=node(tag);if(tag==='a')el.click=()=>{download={name:el.download,blob:blobs[el.href]};};return el;},
        createTextNode:x=>x,body:node()
    };
    const blobs={};
    const context=vm.createContext({
        window,document,byId,mock,native,Option:function(text,value){this.text=text;this.value=value;},
        populate(){},count:0,matchMedia:()=>({matches:false}),CSS:{supports:()=>true},
        navigator:{clipboard:{async writeText(text){if(copyFails)throw Error('denied');copied=text;}}},
        Blob,URL:{createObjectURL(blob){const id='blob:'+Object.keys(blobs).length;blobs[id]=blob;return id;},revokeObjectURL(){}},
        setTimeout:f=>f(),fetch:async()=>{if(failTemplate)throw Error('unavailable');return {ok:true,text:async()=>template};}
    });
    // Dynamically generated controls set their id property in add().
    const create=document.createElement;
    document.createElement=tag=>{const el=create(tag);Object.defineProperty(el,'id',{set(id){els[id]=el;},get(){return Object.keys(els).find(id=>els[id]===el);}});return el;};
    for(const file of ['demo/builder-data.js','demo/export-script.js','demo/builder.js'])vm.runInContext(source(file),context,{filename:file});
    await new Promise(resolve=>setImmediate(resolve));
    return {
        els,window,
        choose(name){const ix=window.K2BuilderData.presets.findIndex(p=>p.name===name);assert.ok(ix>=0);els.preset.value=String(ix);els.preset.onchange();},
        get copied(){return copied;},get download(){return download;},denyClipboard(){copyFails=true;}
    };
}
(async()=>{
    const t=await setup(),e=t.els;
    assert.equal(e.copyScript.disabled,false);
    assert.match(e.fullScript.value,/"buttonStyle": "k2"/);
    t.choose('Modern soft');
    for(const re of [/"buttonStyle": "soft"/,/"alignment": "center"/,/"showIcons": true/,/"theme": "light"/,/"borderRadius": 10/,/"gap": 12/])assert.match(e.fullScript.value,re);
    const soft=e.fullScript.value;
    assert.equal(t.window.K2ActionButtons.config.buttonStyle,'soft');
    await e.copyScript.onclick();
    assert.equal(t.copied,soft);
    e.saveScript.onclick();
    assert.equal(t.download.name,'K2DynamicButtons-v0.3.0-DataLabel-soft.txt');
    assert.equal(await t.download.blob.text(),soft);
    await e.copy.onclick();
    assert.ok(t.copied.startsWith('const config = '));
    assert.match(t.copied,/"buttonStyle": "soft"/);
    assert.ok(!t.copied.includes('<script>'));
    e.saveConfig.onclick();
    assert.equal(t.download.name,'K2DynamicButtons-config.txt');
    assert.equal(await t.download.blob.text(),t.copied+'\n');
    t.choose('Native K2 profile');
    assert.match(e.fullScript.value,/"buttonStyle": "k2"/);
    t.choose('Modern soft');
    e.actionStyles.value='{invalid';e.actionStyles.listeners.change();
    assert.ok(e.copyScript.disabled&&e.saveScript.disabled&&e.copy.disabled&&e.saveConfig.disabled);
    assert.equal(e.fullScript.value,'');
    assert.equal(e.snippet.textContent,'');
    e.actionStyles.value='{}';e.actionStyles.listeners.change();
    assert.equal(e.copyScript.disabled,false);
    t.denyClipboard();await e.copyScript.onclick();
    assert.ok(e.scriptDetails.open&&e.fullScript.selected);
    const unavailable=await setup(true);
    assert.ok(unavailable.els.copyScript.disabled&&unavailable.els.saveScript.disabled);
    assert.equal(unavailable.els.copy.disabled,false);
    assert.match(unavailable.els.scriptStatus.textContent,/unavailable/);
    console.log('PASS: Builder export flow (mock DOM/clipboard/download), modern soft, round trip to K2, invalid settings, denied clipboard, missing template');
})().catch(e=>{console.error(e);process.exitCode=1;});
