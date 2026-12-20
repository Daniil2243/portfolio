import {profile} from './db.js';
const $=s=>document.querySelector(s),form=$('#edit'),modal=$('#modal');
const names=['Новый','Переговоры','Оплачено','Отказ'];
const seed=[['Studio 42','Алина',1,74000],['Лес и свет','Андрей',2,125000],['Northline','Вера',0,84000],['Бюро 19','Михаил',1,34000],['Paper Club','Саша',3,17000],['Волна','Алексей',2,59000],['Маяк','Катя',0,46000],['Rondo','Вера',1,32000]].map(([company,contact,stage,value])=>({id:crypto.randomUUID(),company,contact,stage,value,note:''}));
for(const select of [$('#stage'),form.elements.stage])names.forEach((n,i)=>select.add(new Option(n,i)));
let session,rows,editing,dir=-1;
const rub=value=>value.toLocaleString('ru-RU')+' ₽';
const notice=message=>$('#notice').textContent=message;
function element(type,text,cls=''){const x=document.createElement(type);x.textContent=text;x.className=cls;return x}
function render(){
 const search=$('#search').value.toLowerCase().trim(),stage=$('#stage').value;
 const view=rows.filter(c=>(!stage||c.stage===+stage)&&(c.company+' '+c.contact).toLowerCase().includes(search)).sort((a,b)=>dir*(a.value-b.value));
 const total=list=>rub(list.reduce((n,x)=>n+x.value,0)),won=view.filter(c=>c.stage===2);
 $('#sum').textContent=total(view);$('#total').textContent='Клиентов в выборке · '+view.length;
 $('#won').textContent=total(won);$('#ratio').textContent=(view.length?Math.round(won.length*100/view.length):0)+'% по числу сделок';
 $('#chart').replaceChildren(...names.map((name,s)=>{
  const n=view.filter(c=>c.stage===s).length,d=element('div',''),line=element('i',''),bar=element('b','');
  bar.style.width=100*n/Math.max(1,view.length)+'%';line.append(bar);d.append(name,line,String(n));return d;
 }));
 $('#rows').replaceChildren(...view.map(c=>{
   const button=element('button','','row');button.append(element('strong',c.company),element('span',c.contact),element('span',names[c.stage],'phase s'+c.stage),element('span',rub(c.value)));button.onclick=()=>openCard(c);return button;
 }));
 if(!view.length)$('#rows').append(element('p','Пока нет совпадений. Измените фильтр или добавьте клиента.','row'));
}
function reset(){$('#search').value=$('#stage').value='';notice('');render()}
async function activate(name,password,create){
 session=await profile(name,password,create);rows=session.rows??seed;
 $('#account').textContent=name||'Демо';$('#auth').hidden=!!name;$('#exit').hidden=!name;reset();
}
async function update(next){await session.save(next);rows=next;reset()}
function openCard(c){
 editing=c?.id;form.reset();$('#remove').hidden=!c;$('#edit output').textContent='';
 if(c)for(const key of ['company','contact','value','stage','note'])form.elements[key].value=c[key];
 modal.showModal();
}
function parse(c){
 if(!c||typeof c.company!=='string'||!c.company.trim()||c.company.length>80||typeof c.contact!=='string'||!c.contact.trim()||c.contact.length>100||typeof c.note!=='string'||c.note.length>800||!Number.isInteger(c.stage)||!names[c.stage]||!Number.isInteger(c.value)||c.value<0||c.value>999999999)throw Error('Проверьте данные клиента');
 return {id:crypto.randomUUID(),company:c.company.trim(),contact:c.contact.trim(),stage:c.stage,value:c.value,note:c.note};
}
form.onsubmit=async e=>{
 e.preventDefault();
 try{
  const data=Object.fromEntries(new FormData(form)),c=parse({...data,stage:+data.stage,value:+data.value});
  await update(editing?rows.map(x=>x.id===editing?{...c,id:editing}:x):[c,...rows]);modal.close();
 }catch{$('#edit output').textContent='Проверьте данные и доступ к хранилищу'}
};
$('#remove').onclick=async()=>{if(confirm('Удалить запись?')){await update(rows.filter(c=>c.id!==editing));modal.close()}};
$('#new').onclick=()=>openCard();
$('#search').oninput=$('#stage').onchange=()=>{notice('');render()};
$('#sort').onclick=e=>{dir=-dir;e.target.textContent=dir===1?'Сумма ↑':'Сумма ↓';render()};
$('#auth').onclick=()=>$('#login').showModal();
$('#exit').onclick=()=>location.reload();
$('#unlock').onsubmit=async e=>{
 e.preventDefault();const f=e.target,login=f.elements.user.value.trim(),out=$('#unlock output');if(login.length<2){out.textContent='Укажите логин';return}
 out.textContent='Открываем базу…';
 try{await activate(login,f.elements.pass.value,e.submitter.value==='create');f.reset();out.textContent='';$('#login').close()}
 catch(err){out.textContent=err.message==='Логин занят'?err.message:'Проверьте логин и пароль';f.elements.pass.value=''}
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
  await update([...fresh,...rows]);notice('Добавлено записей · '+fresh.length+' из '+imported.length);
 }catch{notice('Импорт отменён. Используйте экспорт Orbit, до 2 МБ и 2 000 строк.')}
 e.target.value='';
};
$('#export').onclick=()=>{
 const link=element('a','');link.download='orbit.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(rows,null,2)],{type:'application/json'}));link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),2000);notice('Экспорт всей базы без шифрования. Храните файл в безопасном месте.');
};
await activate('');
