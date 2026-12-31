export function mountBooking(){
const $=s=>document.querySelector(s), paths={phone:'M6 3H3C2 13 11 22 21 21V16L16 14L13 16Q9 14 8 11L10 8L8 3Z',pin:'M12 22S4 14 4 10A8 8 0 1 1 20 10Q20 14 12 22ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',date:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',menu:'M2 6h20M2 12h20M2 18h20',route:'M7 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M22 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M7 18h10a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h10'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('i').forEach(i=>i.outerHTML=icon(i.dataset.i))
const tabs=[...document.querySelectorAll('.tabs button')],endField=$('#end'),dayField=$('#day'),timeField=$('#hour')
let hourly=false,drop='',duration='2 hours'
function mode(h){
if(endField.lastElementChild)(hourly?duration=endField.lastElementChild.value:drop=endField.lastElementChild.value)
hourly=h
tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(h)))
endField.setAttribute('for',h?'duration':'dropoff')
endField.innerHTML=h?icon('clock')+'Duration<select id="duration" name="duration">'+Array.from({length:12},(_,i)=>'<option>'+(i+1)+(i?' hours':' hour')+'</option>').join('')+'</select>':icon('pin')+'Drop-off<input id="dropoff" name="dropoff" required placeholder="Address or airport" list="airports">'
endField.lastElementChild.value=h?duration:drop
}
tabs.forEach((b,i)=>b.onclick=()=>mode(!!i));mode(false)
const now=()=>new Date().toLocaleString('sv-SE',{timeZone:'America/New_York'}).slice(0,16)
dayField.min=now().slice(0,10)
$('#ride').oninput=()=>timeField.setCustomValidity('')
$('#ride').onsubmit=e=>{
e.preventDefault()
if(dayField.value+' '+timeField.value<=now()){timeField.setCustomValidity('Choose a future time in New York.');timeField.reportValidity();return}
const info=[hourly?'Hourly':'One way','Pick-up: '+$('#pickup').value,(hourly?'Duration: ':'Drop-off: ')+endField.lastElementChild.value,dayField.value+' at '+timeField.value+' ET'].join('\n')
$('#summary').textContent=info
$('#email').href='mailto:allcomfortlimo@gmail.com?subject=Ride%20quote&body='+encodeURIComponent('Please quote this trip.\n\n'+info)
$('dialog').showModal()
}
if($('.scene')&&matchMedia('(pointer:fine) and (min-width:1100px) and (prefers-reduced-motion:no-preference)').matches){
$('.hero').onpointermove=e=>$('.scene').style.transform='perspective(1500px) scale(1.02) rotateY('+((e.clientX/innerWidth-.5)*1.4)+'deg)'
$('.hero').onpointerleave=()=>$('.scene').style.transform=''
}

$('dialog .dialog-close').onclick=()=> $('dialog').close();

}
