import data from './fleet-data.json';
export const vehicles=data;
export const bookingURL='https://allcomfortlimo.com/book-now/';
export const reservationsURL='https://allcomfortlimo.com/reservations/';
export const dispatchEmail='info@allcomfortlimo.com';
export const dispatchPhone='(646) 839-9790';
export const whatsappURL='https://wa.me/16468399790';
export const favoriteKey='all-comfort-favorites-v3';
export const vehicleURL=v=>'/cars/'+v.id+'/';
export const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
export const seatText=v=>v.passengers?v.passengers+' passengers':'Capacity on request';
export function getVehicle(value){return vehicles.find(v=>v.id===value||String(v.index)===String(value))||null;}
export function hourlyEstimate(vehicle,hours){const requested=Math.max(1,Math.min(24,Number(hours)||1)),billed=Math.max(requested,vehicle.minimum_hours||1);return {requested,billed,rate:vehicle.hourly_usd,total:billed*vehicle.hourly_usd,minimum:vehicle.minimum_hours||null}}
export function readFavorites(){try{const a=JSON.parse(window.localStorage.getItem(favoriteKey)||'[]');return [...new Set(a.map(x=>String(x)).filter(x=>vehicles.some(v=>String(v.index)===x)))];}catch{return []}}
export function writeFavorites(ids){try{window.localStorage.setItem(favoriteKey,JSON.stringify(ids));}catch{};window.dispatchEvent(new CustomEvent('acl:favorites',{detail:ids}));}
