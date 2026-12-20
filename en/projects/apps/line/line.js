import {profile} from './db.js';
const $=s=>document.querySelector(s),form=$('#edit'),modal=$('#modal');
const names=['Lead','In talks','Paid','Lost'];
const seed=[['Studio 42','Alina',1,74000],['Forest & Light','Andrew',2,125000],['Northline','Vera',0,84000],['Bureau 19','Michael',1,34000],['Paper Club','Sasha',3,17000],['Wave','Alex',2,59000],['Beacon','Kate',0,46000],['Rondo','Vera',1,32000]].map(([company,contact,stage,value])=>({id:crypto.randomUUID(),company,contact,stage,value,note:''}));
for(const select of [$('#stage'),form.elements.stage])names.forEach((n,i)=>select.add(new Option(n,i)));
let session,rows,editing,dir=-1;
const rub=value=>value.toLocaleString('en-US')+' USD';
const notice=message=>$('#notice').textContent=message;
function element(type,text,cls=''){const x=document.createElement(type);x.textContent=text;x.className=cls;return x}
function render(){
 const search=$('#search').value.toLowerCase().trim(),stage=$('#stage').value;
 const view=rows.filter(c=>(!stage||c.stage===+stage)&&(c.company+' '+c.contact).toLowerCase().includes(search)).sort((a,b)=>dir*(a.value-b.value));
 const total=list=>rub(list.reduce((n,x)=>n+x.value,0)),won=view.filter(c=>c.stage===2);
 $('#sum').textContent=total(view);$('#total').textContent='Matching clients · '+view.length;
 $('#won').textContent=total(won);$('#ratio').textContent=(view.length?Math.round(won.length*100/view.length):0)+'% of deals';
 $('#chart').replaceChildren(...names.map((name,s)=>{
  const n=view.filter(c=>c.stage===s).length,d=element('div',''),line=element('i',''),bar=element('b','');
  bar.style.width=100*n/Math.max(1,view.length)+'%';line.append(bar);d.append(name,line,String(n));return d;
 }));
 $('#rows').replaceChildren(...view.map(c=>{
   const button=element('button','','row');button.append(element('strong',c.company),element('span',c.contact),element('span',names[c.stage],'phase s'+c.stage),element('span',rub(c.value)));button.onclick=()=>openCard(c);return button;
 }));
 if(!view.length)$('#rows').append(element('p','No matches. Change the filter or add a client.','row'));
}
function reset(){$('#search').value=$('#stage').value='';notice('');render()}
async function activate(name,password,create){
 session=await profile(name,password,create);rows=session.rows??seed;
 $('#account').textContent=name||'Demo';$('#auth').hidden=!!name;$('#exit').hidden=!name;reset();
}
async function update(next){await session.save(next);rows=next;reset()}
function openCard(c){
 editing=c?.id;form.reset();$('#remove').hidden=!c;$('#edit output').textContent='';
 if(c)for(const key of ['company','contact','value','stage','note'])form.elements[key].value=c[key];
 modal.showModal();
}
function parse(c){
 if(!c||typeof c.company!=='string'||!c.company.trim()||c.company.length>80||typeof c.contact!=='string'||!c.contact.trim()||c.contact.length>100||typeof c.note!=='string'||c.note.length>800||!Number.isInteger(c.stage)||!names[c.stage]||!Number.isInteger(c.value)||c.value<0||c.value>999999999)throw Error('Check the client details');
 return {id:crypto.randomUUID(),company:c.company.trim(),contact:c.contact.trim(),stage:c.stage,value:c.value,note:c.note};
}
form.onsubmit=async e=>{
 e.preventDefault();
 try{
  const data=Object.fromEntries(new FormData(form)),c=parse({...data,stage:+data.stage,value:+data.value});
  await update(editing?rows.map(x=>x.id===editing?{...c,id:editing}:x):[c,...rows]);modal.close();
 }catch{$('#edit output').textContent='Check input and storage access'}
};
$('#remove').onclick=async()=>{if(confirm('Delete this record?')){await update(rows.filter(c=>c.id!==editing));modal.close()}};
$('#new').onclick=()=>openCard();
$('#search').oninput=$('#stage').onchange=()=>{notice('');render()};
$('#sort').onclick=e=>{dir=-dir;e.target.textContent=dir===1?'Amount ↑':'Amount ↓';render()};
$('#auth').onclick=()=>$('#login').showModal();
$('#exit').onclick=()=>location.reload();
$('#unlock').onsubmit=async e=>{
 e.preventDefault();const f=e.target,login=f.elements.user.value.trim(),out=$('#unlock output');if(login.length<2){out.textContent='Enter a username';return}
 out.textContent='Unlocking…';
 try{await activate(login,f.elements.pass.value,e.submitter.value==='create');f.reset();out.textContent='';$('#login').close()}
 catch(err){out.textContent=err.message==='Username already taken'?err.message:'Check your username and password';f.elements.pass.value=''}
};
for(const b of document.querySelectorAll('.cancel'))b.onclick=()=>b.closest('dialog').close();
$('#login').onclose=()=>{$('#unlock').reset();$('#unlock output').textContent=''};
$('#load').onclick=()=>$('#file').click();
$('#file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
  if(f.size>2000000)throw Error();
  const data=JSON.parse(await f.text());if(!Array.isArray(data)||data.length>2000)throw Error();
  const imported=data.map(parse),ids=new Set(rows.map(x=>JSON.stringify({...x,id:null})));
  const fresh=imported.filter(x=>{const key=JSON.stringify({...x,id:null});if(ids.has(key))return false;ids.add(key);return true});
  await update([...fresh,...rows]);notice('Rows added · '+fresh.length+' of '+imported.length);
 }catch{notice('Import canceled. Use an Orbit export of up to 2 MB and 2,000 rows.')}
 e.target.value='';
};
$('#export').onclick=()=>{
 const link=element('a','');link.download='orbit.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(rows,null,2)],{type:'application/json'}));link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),2000);notice('Full export without encryption. Keep the file in a safe place.');
};
await activate('');
