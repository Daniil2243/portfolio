(() => {
 const en=document.documentElement.lang.startsWith('en'), t=(ru,eng)=>en?eng:ru;
 const el=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const assets=new URL('.',document.currentScript.src).href;const project=document.body.dataset.slug;
 const form=all('form').at(-1);
 for(const field of all('input[placeholder],textarea[placeholder]'))if(!field.labels.length)field.setAttribute('aria-label',field.placeholder);
 for(const a of all('a[href="#"]'))a.href='#top';
 document.body.id='top';
 function addDate(){
   const date=el('input[type=date]'), now=new Date();
   now.setMinutes(now.getMinutes()-now.getTimezoneOffset());
   date.min=now.toISOString().slice(0,10);
   date.addEventListener('change',()=>date.setCustomValidity(''));
 }
 if(project==='coffee'||project==='lumi'){
   addDate();
   const check=()=>{const date=el('input[type=date]'),time=el('input[type=time]');date.setCustomValidity(new Date(date.value+'T'+time.value)<=new Date()?t('Выберите будущее время','Choose a future time'):'')};
   form.addEventListener('input',check);
 }
 if(project==='forma')all('[data-scene]').forEach(b=>b.onclick=()=>{
   el('.scene').src=assets+b.dataset.scene+'.webp';
   el('.scene').alt=b.textContent;
   all('[data-scene]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 });
 if(project==='move')all('[data-pass]').forEach(b=>b.onclick=()=>{
   el('#plan').selectedIndex=+b.dataset.pass;el('#plan').dispatchEvent(new Event('change'));el('#price').scrollIntoView();
 });
 if(project==='sayhello'){
   let i=0;
   const phrases=[["I'm on my way.","Я уже в пути."],["It's on me.","Я угощаю."],["Take your time.","Не торопись."]];
   el('#word').onclick=()=>{i=(i+1)%phrases.length;el('#phrase').textContent=phrases[i][0];el('#meaning').textContent=phrases[i][1];};
 }
 if(project==='aura-event'){
   all('[data-desc]').forEach((b,i)=>{b.addEventListener('click',()=>{el('dialog img').src=assets+'event'+(i+2)+'.webp';el('dialog img').alt=b.textContent;});});
 }
 if(project==='print-point'){
   const qty=el('#qty'),kind=el('#kind'),paper=el('#paper');
   function estimate(){
     el('#price').textContent=qty.value&&qty.validity.valid?(+qty.value*+kind.value*+paper.value).toLocaleString(en?'en-US':'ru-RU',{style:'currency',currency:en?'USD':'RUB'}):t('Тираж от 1 до 100 000','Enter 1 to 100,000');
   }
   form.addEventListener('input',estimate);form.addEventListener('change',estimate);estimate();
 }
 if(['heatline','print-point'].includes(project)){
   all('.tile').forEach((tile,i)=>{
     const select=all('form select')[project==='heatline'?1:0],b=document.createElement('button');
     b.className='save-copy';b.textContent=t('Выбрать →','Select →');b.onclick=()=>{select.selectedIndex=i;select.dispatchEvent(new Event('change',{bubbles:true}));el('#order').scrollIntoView();};tile.append(b);
   });
 }
 if(form){
   const button=document.createElement('button');
   button.className='save-copy';button.type='button';button.hidden=true;button.textContent=t('Скачать заявку (.txt)','Download request (.txt)');
   form.append(button);
   form.addEventListener('input',()=>button.hidden=true);
   form.addEventListener('submit',e=>{
     e.preventDefault();
     const response=form.querySelector('#status, output:not(#quantity)');
     if(response)response.textContent=t('Демо · Заявка готова. Данные остались в браузере.','Demo · Request ready. No data was sent.');
     button.hidden=false;
   });
   button.onclick=()=>{
     const rows=[document.title,...[...form.querySelectorAll('input,select,textarea,#price')].map(x=>x.tagName==='SELECT'?x.selectedOptions[0].text:(x.value||x.textContent))];
     const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/plain;charset=utf-8'}));a.download=project+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
   };
 }
})();
