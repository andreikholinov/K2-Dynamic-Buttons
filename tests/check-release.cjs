const fs=require('node:fs');const vm=require('node:vm');const assert=require('node:assert/strict');const path=require('node:path');const root=path.resolve(__dirname,'..');const js=fs.readFileSync(path.join(root,'dist/K2DynamicButtons-v0.3.0.js'),'utf8');const txt=fs.readFileSync(path.join(root,'dist/K2DynamicButtons-v0.3.0-DataLabel.txt'),'utf8');assert.equal(txt.trim(),'<script>\n'+js.trim()+'\n</script>');new vm.Script(js);new vm.Script(js.replace(/\r?\n/g,''));console.log('PASS: source syntax, flattened syntax, matching DataLabel payload');

// Validate the Builder's generated payload across every shipped preset.
const builderEnv={window:{}};
vm.createContext(builderEnv);
vm.runInContext(fs.readFileSync(path.join(root,'demo/builder-data.js'),'utf8'),builderEnv);
vm.runInContext(fs.readFileSync(path.join(root,'demo/export-script.js'),'utf8'),builderEnv);
const {defaults,presets}=builderEnv.window.K2BuilderData;
const exporter=builderEnv.window.K2BuilderExport;
const header='<script>\n(function () {\n    "use strict";\n    ';
const boundary='\n    const prefix = "[K2 Action Buttons]";';
function verifyExport(config){
    const payload=exporter.installationScript(txt,config);
    assert.ok(payload.startsWith(header+'const config = {'));
    assert.ok(payload.trim().endsWith('</script>'));
    const offset=payload.indexOf(boundary);
    const code=payload.trim().slice('<script>\n'.length,-'\n</script>'.length);
    new vm.Script(code);
    new vm.Script(code.replace(/\r?\n/g,''));
    assert.equal(payload.slice(offset),txt.slice(txt.indexOf(boundary)));
    const evaluated=vm.runInNewContext('('+payload.slice(header.length,offset).replace(/^const config = /,'').replace(/;$/,'')+')');
    assert.equal(JSON.stringify(evaluated),JSON.stringify(config));
    assert.equal((payload.match(/<\/script>/gi)||[]).length,1);
}
verifyExport(defaults);
for(const preset of presets)verifyExport({...defaults,...preset.overrides});
verifyExport({...defaults,markerName:'Name </script> \" \\ test',actionStyles:{'A\u2028B':{icon:'<tag>\u2029'}}});
assert.throws(()=>exporter.installationScript('<script>bad</script>',defaults));
assert.throws(()=>exporter.installationScript(txt.replace(boundary,''),defaults));
console.log('PASS: default and '+presets.length+' presets; complete safe script generation, flattened syntax, untouched engine body, invalid template rejection');

require("./check-builder-export-flow.cjs");
