'use client';
import {useEffect} from 'react';

export default function MotionEngine(){
  useEffect(()=>{
    const root=document.documentElement;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('motion-ready');

    // 1. Top reading progress hairline + subtle private-jet scroll parallax
    let raf=0;
    const bar=document.querySelector('.scroll-progress-bar');
    const header=document.querySelector('.site-header.unified-header');
    const heroType=document.querySelector('.hero-type');
    const corpVisual=document.querySelector('.corporate-visual');
    const updateScroll=()=>{
      raf=0;
      const y=window.scrollY;
      const doc=document.documentElement;
      const max=Math.max(1,doc.scrollHeight-window.innerHeight);
      const progress=Math.min(1,Math.max(0,y/max));
      if(bar)bar.style.transform='scaleX('+progress.toFixed(4)+')';
      if(header){
        header.classList.toggle('is-condensed',y>24);
        // Adaptive light/dark glass header (Northlane signature)
        const probeY=Math.min(window.innerHeight-1,(header.getBoundingClientRect().bottom||74)+8);
        const darkBands=[...document.querySelectorAll('[data-surface="dark"]')];
        const overDark=darkBands.some(el=>{
          const r=el.getBoundingClientRect();
          return r.top<=probeY&&r.bottom>=probeY;
        });
        const hasDeclared=darkBands.length>0;
        if(hasDeclared){
          header.dataset.tone=overDark?'dark':'light';
        }else{
          header.dataset.tone='light';
        }
      }
      // Subtle floating dispatch visibility (hidden over hero on home)
      const hero=document.querySelector('#home');
      if(hero){
        const r=hero.getBoundingClientRect();
        document.body.classList.toggle('past-hero',r.bottom<120);
        if(!reduced&&heroType&&r.bottom>0&&window.innerWidth>860){
          heroType.style.transform='translate3d(-50%,'+Math.min(54,y*0.14).toFixed(1)+'px,0)';
        }else if(heroType){
          heroType.style.transform='';
        }
      }else{
        document.body.classList.add('past-hero');
      }
      if(!reduced&&corpVisual&&window.innerWidth>860){
        const cr=corpVisual.parentElement?.getBoundingClientRect();
        if(cr&&cr.top<window.innerHeight&&cr.bottom>0){
          const delta=(window.innerHeight/2-(cr.top+cr.height/2))*0.06;
          corpVisual.style.transform='scale(1.06) translate3d(0,'+delta.toFixed(1)+'px,0)';
        }
      }else if(corpVisual){
        corpVisual.style.transform='';
      }
    };
    const onScroll=()=>{if(!raf)raf=window.requestAnimationFrame(updateScroll)};
    updateScroll();
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll,{passive:true});

    // 2. Scroll-triggered editorial reveals + heritage number count-up
    const revealEls=[...document.querySelectorAll('[data-reveal]')];
    const countUp=el=>{
      const strong=el.querySelector?.('strong');
      if(!strong||strong.dataset.counted)return;
      const raw=strong.textContent.trim();
      const m=raw.match(/^(\d+)(.*)$/);
      if(!m)return;
      strong.dataset.counted='1';
      const end=Number(m[1]),suffix=m[2]||'',start=end>1900?end-25:0,dur=900,t0=performance.now();
      const step=now=>{
        const p=Math.min(1,(now-t0)/dur);
        const eased=1-Math.pow(1-p,3);
        strong.textContent=Math.round(start+(end-start)*eased)+suffix;
        if(p<1)requestAnimationFrame(step);
        else strong.textContent=raw;
      };
      requestAnimationFrame(step);
    };
    let io;
    if(reduced||!('IntersectionObserver' in window)){
      revealEls.forEach(el=>el.classList.add('is-visible'));
    }else{
      io=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add('is-visible');
            if(entry.target.classList.contains('heritage-item'))countUp(entry.target);
            io.unobserve(entry.target);
          }
        });
      },{threshold:0.08,rootMargin:'0px 0px -40px 0px'});
      revealEls.forEach(el=>{
        const r=el.getBoundingClientRect();
        if(r.top<window.innerHeight*0.98){
          el.classList.add('is-visible');
          if(el.classList.contains('heritage-item'))countUp(el);
        }else{
          io.observe(el);
        }
      });
    }

    // 3. Subtle pointer sheen for .beam-card elements (Kolpu rotating/tracked border beam)
    const canHover=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onMove=e=>{
      const card=e.target.closest?.('.beam-card');
      if(!card)return;
      const r=card.getBoundingClientRect();
      card.style.setProperty('--mx',((e.clientX-r.left)/Math.max(1,r.width)*100).toFixed(1)+'%');
      card.style.setProperty('--my',((e.clientY-r.top)/Math.max(1,r.height)*100).toFixed(1)+'%');
    };
    if(!reduced&&canHover){
      document.addEventListener('pointermove',onMove,{passive:true});
    }

    return()=>{
      if(raf)window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll',onScroll);
      window.removeEventListener('resize',onScroll);
      io?.disconnect();
      document.removeEventListener('pointermove',onMove);
    };
  },[]);
  return null;
}
