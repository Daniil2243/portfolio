const $=s=>document.querySelector(s);
const series={'Porsche 911':['c','q','k'],'Mercedes-AMG GT':['i','w'],'Audi R8':['y','g'],'BMW M':['r','p','j','n']};
const sample=[
 ['Porsche','911 Carrera',14500000,385,'Rear-wheel',0],
 ['Mercedes-AMG','GT',17200000,585,'All-wheel',1],
 ['Audi','R8',16100000,610,'All-wheel',2],
 ['BMW','M4',9350000,510,'Rear-wheel',3],
 ['Porsche','911 GT3',25800000,510,'Rear-wheel',0],
 ['BMW','M5',11900000,600,'All-wheel',3]
].map(([brand,model,price,power,drive,i],id)=>({id:String(id),brand,model,price,power,drive,series:Object.keys(series)[i]}));
let {cars,fav,requests}=JSON.parse(localStorage.getItem('gran.en.v1')||'null')||{cars:sample,fav:[],requests:[]};
let savedOnly=false,current;
const filter=$('#filters'),edit=$('#editor'),choice=$('#choice');
const save=()=>localStorage.setItem('gran.en.v1',JSON.stringify({cars,fav,requests}));
function optionList(input,values,first){
 input.replaceChildren(...(first?[new Option(first,'')]:[]),...Array.from(new Set(values),v=>new Option(v,v)));
}
function reset(){
 optionList($('#brand'),cars.map(c=>c.brand),'All makes');
 optionList($('#drive'),cars.map(c=>c.drive),'Any');
 $('#power').value=$('#price').value='';savedOnly=false;models();render();
}
function models(){optionList($('#model'),cars.filter(c=>!$('#brand').value||c.brand===$('#brand').value).map(c=>c.model),'All models')}
function node(type,label='',css=''){const e=document.createElement(type);e.textContent=label;e.className=css;return e}
const photo=k=>'../../../../media/'+k+'.webp';
const title=c=>c.brand+' '+c.model;
const cost=c=>Number(c.price).toLocaleString('en-US')+' ₽';
const info=c=>c.power+' hp　/　'+c.drive+' drive';
function album(c){
 const group=[...series[c.series]];
 if(c.model==='911 GT3')group.unshift(group.pop());
 if(c.model==='M5')group.push(...group.splice(0,2));
 return group;
}
function render(){
 const list=cars.filter(c=>(!savedOnly||fav.includes(c.id))&&['brand','model','drive'].every(k=>!$('#'+k).value||$('#'+k).value===c[k])&&(!$('#price').value||+c.price<=+$('#price').value)&&+c.power>=+$('#power').value);
 $('#grid').replaceChildren();$('#count').textContent=list.length;
 $('#saved').textContent=savedOnly?'All cars':'Favorites ('+fav.length+')';
 $('#mode').textContent=(savedOnly?'Favorites · ':'')+(list.length?'':'No matches. Reset the filters.');
 for(const c of list){
   const card=node('article'),open=node('button',title(c),'preview'),img=node('img'),line=node('div','','line'),active=fav.includes(c.id),star=node('button',active?'♥':'♡');
   img.src=photo(album(c)[0]);img.alt='';img.loading='lazy';open.prepend(img);open.onclick=()=>view(c);
   star.setAttribute('aria-label','Favorite · '+title(c));star.setAttribute('aria-pressed',active);
   star.onclick=()=>{fav=active?fav.filter(x=>x!==c.id):[...fav,c.id];save();render()};
   line.append(node('strong',cost(c)),star);card.append(open,node('p',info(c)),line);$('#grid').append(card);
 }
}
function view(c){
 current=c;const big=node('img'),thumbs=node('div','','thumbs');big.id='big';big.alt=title(c);
 for(const [i,k] of album(c).entries()){
  const thumb=node('button'),img=node('img');img.src=photo(k);img.alt='View '+(i+1);thumb.append(img);
  thumb.onclick=()=>{big.src=img.src;for(const t of thumbs.children)t.setAttribute('aria-pressed',t===thumb)};
  thumbs.append(thumb);
 }
 thumbs.firstChild.click();$('#viewer').replaceChildren(node('h2',title(c)),big,thumbs,node('p',info(c)+' · '+cost(c)),node('p','Series gallery. Colors and configurations vary.','data'));
 $('#inquiry output').textContent='';$('#detail').showModal();$('#detail').scrollTop=0;
}
$('#inquiry input').min=new Date(Date.now()+86400000).toISOString().slice(0,10);
$('#inquiry').onsubmit=e=>{
 e.preventDefault();const {date,visitor}=Object.fromEntries(new FormData(e.target));
 if(requests.some(r=>r.car===title(current)&&r.date===date)){$('#inquiry output').textContent='This date is already booked';return}
 requests.push({date,visitor,car:title(current)});save();$('#inquiry output').textContent='Saved. Open Manage to see the request.';
};
function manage(){
 choice.replaceChildren(new Option('Add vehicle',''),...cars.map(c=>new Option(title(c),c.id)));
 choice.onchange();$('#leads').replaceChildren(...(requests.length?requests.map(r=>node('p',r.date+' · '+r.car+' · '+r.visitor)):[node('p','No requests yet')]));
}
choice.onchange=()=>{
 const c=cars.find(x=>x.id===choice.value);
 for(const name of ['brand','model','power','price','drive','series']){
  const field=edit.elements[name];field.value=c?.[name]??field.options?.[0].value??'';
 }
 $('#del').disabled=!c;$('#editor output').textContent='';
};
edit.onsubmit=e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(edit));
 if(!data.brand.trim()||!data.model.trim())return;
 const i=cars.findIndex(x=>x.id===choice.value);
 if(i<0)cars.push({...data,id:crypto.randomUUID()});else Object.assign(cars[i],data);
 save();reset();manage();$('#editor output').textContent='Catalog updated';
};
$('#del').onclick=()=>{if(choice.value&&confirm('Remove this vehicle from the local catalog?')){cars=cars.filter(c=>c.id!==choice.value);fav=fav.filter(x=>x!==choice.value);save();reset();manage()}};
$('#admin').onclick=()=>{manage();$('#manager').showModal()};
$('#saved').onclick=()=>{savedOnly=!savedOnly;render();$('#catalog').scrollIntoView()};
for(const b of document.querySelectorAll('.close'))b.onclick=()=>b.closest('dialog').close();
filter.oninput=e=>{if(e.target.id==='brand')models();render()};
filter.onreset=e=>{e.preventDefault();reset()};filter.onsubmit=e=>e.preventDefault();
optionList(edit.elements.series,Object.keys(series));reset();
