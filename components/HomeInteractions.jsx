'use client';
import {useEffect} from 'react';
export default function HomeInteractions(){
  useEffect(()=>{
    let alive=true, observer, tourStarted=false, target, cleanupMotion, cleanupTour;
    const tabBtns=[...document.querySelectorAll('[data-console-tab]')];
    const onTab=e=>{
      const btn=e.currentTarget,key=btn.dataset.consoleTab;
      tabBtns.forEach(b=>{
        const active=b===btn;
        b.classList.toggle('is-active',active);
        b.setAttribute('aria-selected',String(active));
      });
      const q=document.querySelector('#panelQuote'),f=document.querySelector('#panelFleet');
      if(q)q.hidden=key!=='quote';
      if(f)f.hidden=key!=='fleet';
    };
    tabBtns.forEach(b=>b.addEventListener('click',onTab));

    const loadTour=async()=>{if(!alive||tourStarted)return;tourStarted=true;observer?.disconnect();try{const {mountTour}=await import('./runtime/tour.js');if(alive)cleanupTour=mountTour()}catch(e){console.warn('3D viewer unavailable',e);target?.classList.add('no-webgl');target?.classList.remove('pending-tour');const hint=document.querySelector('#hint');if(hint)hint.textContent='3D unavailable · interior photo shown'}};
    Promise.all([import('./runtime/booking.js'),import('./runtime/reference.js')]).then(([booking,motion])=>{if(!alive)return;booking.mountBooking();cleanupMotion=motion.mountMotion();target=document.querySelector('#tour');if(target){if('IntersectionObserver' in window){observer=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))loadTour()},{rootMargin:'400px'});observer.observe(target)}else loadTour();target.addEventListener('focusin',loadTour,{once:true});target.addEventListener('pointerenter',loadTour,{once:true})}}).catch(e=>console.error('Interactive controls could not initialize',e));
    return()=>{alive=false;observer?.disconnect();cleanupMotion?.();cleanupTour?.();tabBtns.forEach(b=>b.removeEventListener('click',onTab));target?.removeEventListener('focusin',loadTour);target?.removeEventListener('pointerenter',loadTour)};
  },[]);
  return null;
}
