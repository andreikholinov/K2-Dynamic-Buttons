'use strict';
const byId=id=>document.getElementById(id);
const native=byId('nativeSelect');
let selected='', count=0;
const mock={options:{disabled:false},menuDataOptions:[],SelectValueAtIndex(i){const item=this.menuDataOptions.find(x=>x.index===i);if(item&&!item.disabled){selected=item.value;native.value=selected;}},SelectedValue(){return selected;}};
window.jQuery=el=>({data:key=>el===byId('actions_DropDown')&&key==='uiDropdown'?mock:undefined});
function populate(){const mode=byId('actionsSet').value;const names=['',...(mode==='custom'?['Send to Finance','Return to Initiator','Terminate Request','Request Information']:['Approve','Reject','Rework',...(mode==='extra'?['Request Information']:[])])];mock.menuDataOptions=names.map((text,index)=>({index,text,value:text,disabled:text==='Reject'&&byId('disableReject').checked}));native.replaceChildren(...mock.menuDataOptions.map(x=>{const o=new Option(x.text||'Select an item',x.value);o.disabled=x.disabled;return o;}));if(!names.includes(selected))selected='';native.value=selected;}
populate();native.addEventListener('change',()=>{selected=native.value;});
byId('nativeSubmit').addEventListener('click',e=>{e.preventDefault();if(!selected||mock.options.disabled||!mock.menuDataOptions.some(x=>x.value===selected&&!x.disabled))return;byId('log').textContent='Native Action Task clicked: '+selected+'\nSimulated submissions: '+(++count);});
