'use client';
import {useEffect} from 'react';

export default function MotionEngine(){
  useEffect(()=>{
    const root=document.documentElement;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    root.classList.add('motion-ready');

    // 1. Scroll progress line, header shrink/blur & gentle parallax
    let raf=0;
    const bar=document.querySelector('.scroll-progress-bar');
    const header=document.querySelector('.site-header.sticky-header');
    const heroImg=document.querySelector('.hero-clean-media img');
    const corpVisual=document.querySelector('.corporate-visual');
    const numerals=[...document.querySelectorAll('.section-numeral')];

    const updateScroll=()=>{
      raf=0;
      const y=window.scrollY;
      const doc=document.documentElement;
      const max=Math.max(1,doc.scrollHeight-window.innerHeight);
      const progress=Math.min(1,Math.max(0,y/max));
      if(bar)bar.style.transform='scaleX('+progress.toFixed(4)+')';
      if(header)header.classList.toggle('is-scrolled',y>28);

      const hero=document.querySelector('#home');
      if(hero){
        const r=hero.getBoundingClientRect();
        document.body.classList.toggle('past-hero',r.bottom<120);
        if(!reduced&&heroImg&&r.bottom>0&&window.innerWidth>860){
          heroImg.style.transform='scale(1.06) translate3d(0,'+Math.min(48,y*0.12).toFixed(1)+'px,0)';
        }else if(heroImg){
          heroImg.style.transform='';
        }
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

    // 2. Scroll-triggered reveals + factual counter roll-up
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
      },{threshold:0.06,rootMargin:'0px 0px -30px 0px'});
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

    // 3. Desktop pointer glow + subtle 3D tilt on fleet cards + custom cursor ring
    let cursorEl=null,cx=0,cy=0,tx=0,ty=0,curRaf=0;
    const onMove=e=>{
      tx=e.clientX;
      ty=e.clientY;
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
      if(cursorEl){
        const interactive=!!e.target.closest?.('a, button, summary, input, select, .featured-card, .pc-card, .airport-code-card');
        cursorEl.classList.toggle('is-active',interactive);
      }
    };
    const onLeave=e=>{
      const card=e.target.closest?.('.featured-card, .pc-card');
      if(card)card.style.transform='';
    };
    if(!reduced&&canHover){
      cursorEl=document.createElement('div');
      cursorEl.className='acl-cursor';
      cursorEl.setAttribute('aria-hidden','true');
      document.body.appendChild(cursorEl);
      const tick=()=>{
        cx+=(tx-cx)*0.18;
        cy+=(ty-cy)*0.18;
        cursorEl.style.transform=`translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
        curRaf=window.requestAnimationFrame(tick);
      };
      curRaf=window.requestAnimationFrame(tick);
      document.addEventListener('pointermove',onMove,{passive:true});
      document.addEventListener('pointerout',onLeave,{passive:true});
    }

    return()=>{
      if(raf)window.cancelAnimationFrame(raf);
      if(curRaf)window.cancelAnimationFrame(curRaf);
      window.removeEventListener('scroll',onScroll);
      window.removeEventListener('resize',onScroll);
      io?.disconnect();
      document.removeEventListener('pointermove',onMove);
      document.removeEventListener('pointerout',onLeave);
      cursorEl?.remove();
    };
  },[]);
  return null;
}
