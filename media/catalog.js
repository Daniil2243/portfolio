const filters=[...document.querySelectorAll('[data-group]')];
const cards=[...document.querySelectorAll('[data-tags]')];
function apply(){
 const active=filters.find(b=>b.dataset.group===location.hash.slice(1))||filters[0];
 for(const button of filters)button.setAttribute('aria-pressed',button===active);
 for(const card of cards)card.hidden=active!==filters[0]&&!card.dataset.tags.split(' ').includes(active.dataset.group);
 document.querySelector('.filters output').textContent=cards.filter(x=>!x.hidden).length+' / '+cards.length;
}
for(const b of filters)b.onclick=()=>{history.replaceState(null,'','#'+b.dataset.group);apply()};
window.addEventListener('hashchange',apply);apply();
