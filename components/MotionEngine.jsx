'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

export default function MotionEngine(){
  const pathname=usePathname();

  useEffect(()=>{
    const root=document.documentElement;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    root.classList.add('motion-ready');

    let raf=0;
    const bar=document.querySelector('.scroll-progress-bar');
    const header=document.querySelector('.site-header.sticky-header');
    const corpVisual=document.querySelector('.corporate-visual');
    const numerals=[...document.querySelectorAll('.section-numeral')];
    const surfaceEls=[...document.querySelectorAll('[data-surface], .site-footer, .corporate-landing, .aviation-hero')];

    const updateScroll=()=>{
      raf=0;
      const y=window.scrollY;
      const doc=document.documentElement;
      const max=Math.max(1,doc.scrollHeight-window.innerHeight);
      const progress=Math.min(1,Math.max(0,y/max));
      if(bar)bar.style.transform='scaleX('+progress.toFixed(4)+')';
      if(header){
        header.classList.toggle('is-scrolled',y>28);
        const probeY=Math.round((header.getBoundingClientRect().height||76)*0.55);
        let overDark=false;
        for(const el of surfaceEls){
          const r=el.getBoundingClientRect();
          if(r.top<=probeY&&r.bottom>=probeY){
            overDark=el.dataset.surface?el.dataset.surface==='dark':true;
          }
        }
        header.classList.toggle('is-over-dark',overDark);
      }

      const hero=document.querySelector('#home');
      if(hero){
        const r=hero.getBoundingClientRect();
        document.body.classList.toggle('past-hero',r.bottom<120);
      }else{
        document.body.classList.add('past-hero');
      }

      if(!reduced&&corpVisual&&window.innerWidth>860){
        const cr=corpVisual.parentElement?.getBoundingClientRect();
        if(cr&&cr.top<window.innerHeight&&cr.bottom>0){
          const delta=(window.innerHeight/2-(cr.top+cr.height/2))*0.05;
          corpVisual.style.transform='scale(1.06) translate3d(0,'+delta.toFixed(1)+'px,0)';
        }
      }else if(corpVisual){
        corpVisual.style.transform='';
      }

      if(!reduced&&numerals.length&&window.innerWidth>860){
        numerals.forEach(n=>{
          const r=n.parentElement?.getBoundingClientRect();
          if(r&&r.top<window.innerHeight&&r.bottom>0){
            const shift=(window.innerHeight/2-(r.top+r.height/2))*0.08;
            n.style.transform='translate3d(0,'+shift.toFixed(1)+'px,0)';
          }
        });
      }
    };
    const onScroll=()=>{if(!raf)raf=window.requestAnimationFrame(updateScroll)};
    updateScroll();
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onScroll,{passive:true});

    const revealEls=[...document.querySelectorAll('[data-reveal], .eyebrow, .inner-section > h2, .inner-block')];
    const countUp=el=>{
      const strong=el.querySelector?.('strong');
      if(!strong||strong.dataset.counted)return;
      const raw=strong.textContent.trim();
      const m=raw.match(/^(\d+)(.*)$/);
      if(!m)return;
      strong.dataset.counted='1';
      const end=Number(m[1]),suffix=m[2]||'',start=end>1900?end-20:0,dur=850,t0=performance.now();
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
    const revealVisibleInView=()=>{
      revealEls.forEach(el=>{
        if(el.classList.contains('is-visible'))return;
        const r=el.getBoundingClientRect();
        if(r.top<window.innerHeight*1.15){
          el.classList.add('is-visible');
          if(el.classList.contains('heritage-item'))countUp(el);
          io?.unobserve(el);
        }
      });
    };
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
      },{threshold:0.01,rootMargin:'200px 0px 200px 0px'});
      revealEls.forEach(el=>{
        const r=el.getBoundingClientRect();
        if(r.top<window.innerHeight*1.15){
          el.classList.add('is-visible');
          if(el.classList.contains('heritage-item'))countUp(el);
        }else{
          io.observe(el);
        }
      });
    }
    window.addEventListener('hashchange',revealVisibleInView,{passive:true});

    const onMove=e=>{
      const card=e.target.closest?.('.beam-card, .featured-card, .pc-card, .airport-code-card');
      if(card){
        const r=card.getBoundingClientRect();
        const px=(e.clientX-r.left)/Math.max(1,r.width);
        const py=(e.clientY-r.top)/Math.max(1,r.height);
        card.style.setProperty('--mx',(px*100).toFixed(1)+'%');
        card.style.setProperty('--my',(py*100).toFixed(1)+'%');
        if(card.classList.contains('featured-card')||card.classList.contains('pc-card')){
          const rx=((0.5-py)*4.5).toFixed(2);
          const ry=((px-0.5)*4.5).toFixed(2);
          card.style.transform=`perspective(900px) translateY(-5px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        }
      }
    };
    const onLeave=e=>{
      const card=e.target.closest?.('.featured-card, .pc-card');
      if(card)card.style.transform='';
    };

    if(!reduced&&canHover){
      document.addEventListener('pointermove',onMove,{passive:true});
      document.addEventListener('pointerout',onLeave,{passive:true});
    }

    return()=>{
      if(raf)window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll',onScroll);
      window.removeEventListener('resize',onScroll);
      window.removeEventListener('hashchange',revealVisibleInView);
      io?.disconnect();
      document.removeEventListener('pointermove',onMove);
      document.removeEventListener('pointerout',onLeave);
    };
  },[pathname]);
  return null;
}
