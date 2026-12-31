export function mountCatalog(){

const $=s=>document.querySelector(s), cards=[...document.querySelectorAll('.vehicle-card')], grid=$('#fleetGrid');
const favoriteKey='all-comfort-favorites-v3';let favorites=new Set();try{favorites=new Set(JSON.parse(localStorage.getItem(favoriteKey)||'[]'))}catch{}
const save=()=>{try{localStorage.setItem(favoriteKey,JSON.stringify([...favorites]))}catch{}};
function displayFavorites(){document.querySelectorAll('.favorite').forEach(b=>{const on=favorites.has(b.dataset.id);b.textContent=on?'♥':'♡';b.classList.toggle('saved',on);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Remove saved ':'Save ')+b.closest('.vehicle-card').dataset.name)});$('#favoriteCount').textContent=favorites.size}
function apply(){const types=[...document.querySelectorAll('[name=vehicleType]:checked')].map(x=>x.value);const max=Number($('#maxRate').value),seats=Number($('#seatFilter').value),q=$('#fleetSearch').value.trim().toLowerCase(),only=$('#savedOnly').checked;
$('#rateOutput').textContent='$'+max+' / hour';let n=0;
for(const c of cards){const match=(!types.length||types.includes(c.dataset.group))&&Number(c.dataset.rate)<=max&&(!seats||Number(c.dataset.seats)>=seats)&&(!q||c.textContent.toLowerCase().includes(q))&&(!only||favorites.has(c.dataset.index));c.hidden=!match;if(match)n++}
let ordered=[...cards];const mode=$('#fleetSort').value;if(mode==='price-asc')ordered.sort((a,b)=>a.dataset.rate-b.dataset.rate);else if(mode==='price-desc')ordered.sort((a,b)=>b.dataset.rate-a.dataset.rate);else if(mode==='name')ordered.sort((a,b)=>a.dataset.name.localeCompare(b.dataset.name));else ordered.sort((a,b)=>a.dataset.index-b.dataset.index);ordered.forEach(c=>grid.append(c));$('#vehicleCount').innerHTML='<b>'+n+'</b> '+(n===1?'vehicle':'vehicles');$('#noVehicles').hidden=n>0}
function reset(){document.querySelectorAll('[name=vehicleType]').forEach(c=>c.checked=false);$('#maxRate').value=450;$('#seatFilter').value=0;$('#savedOnly').checked=false;$('#fleetSearch').value='';$('#fleetSort').value='recommended';apply()}
document.querySelectorAll('[name=vehicleType],#maxRate,#seatFilter,#savedOnly,#fleetSearch,#fleetSort').forEach(e=>e.addEventListener(e.matches('select,input[type=checkbox]')?'change':'input',apply));
$('#resetFilters').onclick=reset;$('#clearEmpty').onclick=reset;
document.querySelectorAll('.favorite').forEach(b=>b.onclick=()=>{const k=b.dataset.id;favorites.has(k)?favorites.delete(k):favorites.add(k);save();displayFavorites();apply()});
$('#navFavorite').onclick=()=>{$('#savedOnly').checked=true;apply();document.querySelector('#fleet').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function view(list){grid.classList.toggle('list-mode',list);$('#listView').classList.toggle('active',list);$('#gridView').classList.toggle('active',!list);$('#listView').setAttribute('aria-pressed',list);$('#gridView').setAttribute('aria-pressed',!list)}
$('#listView').onclick=()=>view(true);$('#gridView').onclick=()=>view(false);
$('#filterToggle').onclick=()=>{let open=$('#filterPanel').classList.toggle('filter-open');$('#filterToggle').setAttribute('aria-expanded',open);$('#filterToggle span').textContent=open?'−':'+'}
function estimate(){const opt=$('#estimateVehicle').selectedOptions[0],n=Number($('#hoursRange').value),min=Number(opt.dataset.min),bill=Math.max(n,min);$('#estimateHours').textContent=n;$('#estimateTotal').textContent='$'+(bill*Number(opt.dataset.rate)).toLocaleString('en-US');$('#breakdownRate').textContent='$'+Number(opt.dataset.rate).toLocaleString('en-US');$('#breakdownRequested').textContent=n;$('#breakdownBilled').textContent=bill;$('#minimumNote').textContent=bill+' billed '+(bill===1?'hour':'hours')+(bill>n?' (minimum '+min+'h)':'')}
$('#estimateVehicle').onchange=estimate;$('#hoursRange').oninput=estimate;document.querySelectorAll('[data-estimate]').forEach(b=>b.onclick=()=>{$('#estimateVehicle').value=b.dataset.estimate;estimate();$('#estimate').scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});
document.addEventListener('click',e=>{document.querySelectorAll('.nav-drop[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})});
document.querySelectorAll('.nav-drop').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.nav-drop').forEach(x=>{if(x!==d)x.open=false})}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.nav-drop').forEach(d=>d.open=false)});
displayFavorites();apply();estimate();

}
