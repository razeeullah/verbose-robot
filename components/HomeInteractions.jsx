'use client';
import {useEffect} from 'react';
export default function HomeInteractions(){
  useEffect(()=>{
    let alive=true, observer, tourStarted=false, target, cleanupMotion, cleanupTour;
    const loadTour=async()=>{
      if(!alive||tourStarted)return;
      tourStarted=true;
      observer?.disconnect();
      try{
        const {mountTour}=await import('./runtime/tour.js');
        if(alive)cleanupTour=mountTour();
      }catch(e){
        console.warn('3D viewer unavailable',e);
        target?.classList.add('no-webgl');
        target?.classList.remove('pending-tour');
        const hint=document.querySelector('#hint');
        if(hint)hint.textContent='3D unavailable · interior photo shown';
      }
    };
    import('./runtime/reference.js').then(motion=>{
      if(!alive)return;
      cleanupMotion=motion.mountMotion();
      target=document.querySelector('#tour');
      if(target){
        if('IntersectionObserver' in window){
          observer=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting))loadTour()},{rootMargin:'400px'});
          observer.observe(target);
        }else loadTour();
        target.addEventListener('focusin',loadTour,{once:true});
        target.addEventListener('pointerenter',loadTour,{once:true});
      }
    }).catch(e=>console.error('Interactive controls could not initialize',e));
    return()=>{
      alive=false;
      observer?.disconnect();
      cleanupMotion?.();
      cleanupTour?.();
      target?.removeEventListener('focusin',loadTour);
      target?.removeEventListener('pointerenter',loadTour);
    };
  },[]);
  return null;
}
