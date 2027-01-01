import {whatsappURL} from '../../lib/vehicles.js';

export function mountBooking(){
const $=s=>document.querySelector(s)
const tabs=[...document.querySelectorAll('.tabs button')],endField=$('#end'),dayField=$('#day'),timeField=$('#hour')
let hourly=false,drop='',duration='2 hours'
function mode(h){
if(endField.lastElementChild)(hourly?duration=endField.lastElementChild.value:drop=endField.lastElementChild.value)
hourly=h
tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(h)))
endField.setAttribute('for',h?'duration':'dropoff')
endField.innerHTML=h?'Duration<select id="duration" name="duration">'+Array.from({length:12},(_,i)=>'<option>'+(i+1)+(i?' hours':' hour')+'</option>').join('')+'</select>':'Drop-off<input id="dropoff" name="dropoff" required placeholder="Address or airport" list="airports">'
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
$('#email').href='mailto:info@allcomfortlimo.com?subject=Ride%20quote&body='+encodeURIComponent('Please quote this trip.\n\n'+info)
const wa=$('#whatsappQuote');if(wa)wa.href=whatsappURL+'?text='+encodeURIComponent('Please quote this trip.\n\n'+info)
$('dialog').showModal()
}

$('dialog .dialog-close').onclick=()=> $('dialog').close();

}
