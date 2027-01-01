import {vehicles,vehicleURL,readFavorites,writeFavorites} from '../../lib/vehicles.js';

export function mountMotion(){
  const $=s=>document.querySelector(s);
  const slides=[
    {idx:6,maker:'ROLLS-ROYCE',model:'GHOST',title:'Rolls-Royce Ghost.',tag:'First Class',type:'THE CEREMONIAL FLAGSHIP',sub:'Chauffeur included · 4-hour minimum · inquiry',rate:450,accent:'#e5e7eb'},
    {idx:7,maker:'MERCEDES-BENZ',model:'S-CLASS',title:'Mercedes-Benz S-Class.',tag:'Executive Sedan',type:'QUIET FIRST-CLASS CABIN',sub:'Chauffeur included · up to 3 passengers',rate:160,accent:'#ffffff'},
    {idx:0,maker:'CADILLAC',model:'ESCALADE',title:'Cadillac Escalade.',tag:'Executive SUV',type:'THE SIGNATURE SUV',sub:'Chauffeur included · up to 6 passengers',rate:135,accent:'#ffffff'},
    {idx:3,maker:'ALL COMFORT',model:'STRETCH LIMO',title:'Black stretch limousine.',tag:'Special occasions',type:'MAKE AN ENTRANCE',sub:'Chauffeur included · 8–9 passengers',rate:250,accent:'#d1d5db'},
    {idx:8,maker:'MERCEDES-BENZ',model:'SPRINTER',title:'Mercedes Sprinter van.',tag:'Private Aviation',type:'TARMAC TO DESTINATION',sub:'Chauffeur included · up to 12 passengers',rate:250,accent:'#b9c0ba'}
  ];

  let current=0,front=$('#carA'),back=$('#carB'),busy=false,paused=false,visible=true,timer=0,requested=null,scrambleRaf=0;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const btns=[...document.querySelectorAll('.indicator')];
  const hero=$('.motion-hero'),type=$('.hero-type');
  const heroFav=$('#heroFav');
  const url=i=>'/images/hero-cutouts/slide-'+i+'.webp';

  // Signature Northlane cipher/glyph micro-scramble on eyebrow text
  const glyphs='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  function scrambleTo(el,target){
    if(!el)return;
    cancelAnimationFrame(scrambleRaf);
    if(reduced.matches){el.textContent=target;return}
    const start=performance.now(),dur=360;
    const tick=now=>{
      const p=Math.min(1,(now-start)/dur);
      const locked=Math.floor(p*target.length);
      let out='';
      for(let i=0;i<target.length;i++){
        const ch=target[i];
        if(ch===' '||i<locked)out+=ch;
        else out+=glyphs[(Math.random()*glyphs.length)|0];
      }
      el.textContent=out;
      if(p<1)scrambleRaf=requestAnimationFrame(tick);
      else el.textContent=target;
    };
    scrambleRaf=requestAnimationFrame(tick);
  }

  // Signature Northlane vertical odometer digit roll on #slideNum
  function rollNumber(numStr){
    const el=$('#slideNum');
    if(!el)return;
    if(reduced.matches||!el.animate){el.textContent=numStr;return}
    el.animate(
      [{transform:'translateY(0)',opacity:1},{transform:'translateY(-100%)',opacity:0}],
      {duration:180,easing:'ease-in'}
    ).onfinish=()=>{
      el.textContent=numStr;
      el.animate(
        [{transform:'translateY(100%)',opacity:0},{transform:'translateY(0)',opacity:1}],
        {duration:260,easing:'cubic-bezier(.22,1,.36,1)'}
      );
    };
  }

  function syncFavUI(){
    const favs=readFavorites();
    const curIdx=String(slides[current].idx);
    const saved=favs.includes(curIdx);
    if(heroFav){
      heroFav.classList.toggle('saved',saved);
      heroFav.setAttribute('aria-pressed',saved);
      heroFav.setAttribute('aria-label',(saved?'Remove saved ':'Save ')+slides[current].title.replace(/\.$/,''));
    }
    document.querySelectorAll('.featured-fav').forEach(btn=>{
      const k=btn.dataset.favIdx;
      const isSaved=favs.includes(k);
      btn.classList.toggle('saved',isSaved);
      btn.setAttribute('aria-pressed',isSaved);
    });
  }

  function textFor(i,animateMeta=false){
    const a=slides[i];
    const numStr=String(i+1).padStart(2,'0');
    if(animateMeta)rollNumber(numStr);
    else $('#slideNum').textContent=numStr;

    $('#slideTag').textContent=a.tag;
    if(animateMeta)scrambleTo($('#slideType'),a.type);
    else $('#slideType').textContent=a.type;
    $('#slideTitle').textContent=a.title;
    $('#slideSub').textContent=a.sub;
    $('#slideRate').innerHTML='from $'+a.rate+' <span>/hr</span>';
    $('#heroMaker').textContent=a.maker;
    $('#heroModel').textContent=a.model;
    $('#heroFind').href=vehicleURL(vehicles[a.idx]);
    hero.style.setProperty('--model-color',a.accent);
    btns.forEach((b,j)=>{
      b.classList.toggle('active',j===i);
      b.setAttribute('aria-pressed',j===i);
    });
    syncFavUI();
  }

  function autoplay(){
    clearTimeout(timer);
    hero?.classList.toggle('is-paused',paused||reduced.matches||!visible||document.hidden);
    if(!paused&&!reduced.matches&&visible&&!document.hidden){
      timer=setTimeout(()=>show(current+1,1,false),6100);
    }
  }

  function setPause(v){
    paused=v;
    const t=$('#motionToggle');
    if(t){
      t.textContent=v?'Play motion':'Pause motion';
      t.setAttribute('aria-pressed',v);
      t.setAttribute('aria-label',v?'Play motion for automatic carousel':'Pause motion for automatic carousel');
    }
    autoplay();
  }

  function show(i,dir=1,manual=true){
    const next=(i+slides.length)%slides.length;
    if(manual)setPause(true);
    if(next===current){autoplay();return}
    if(busy){requested={i:next,dir,manual};return}
    busy=true;
    const a=slides[next];
    back.onload=null;back.onerror=null;back.src=url(a.idx);
    const run=()=>{
      if(reduced.matches||!front.animate){
        front.classList.remove('active');
        back.classList.add('active');
        [front,back]=[back,front];
        current=next;
        textFor(next,false);
        busy=false;
        autoplay();
        return;
      }
      const isMobile=window.innerWidth<=860;
      const shift=dir>0?18:-18;
      const base=isMobile?'translate(0, 0)':'translate(-50%, -50%)';
      const outPos=isMobile?`translate(${-shift}%, 0)`:`translate(calc(-50% + ${-shift}%), -50%)`;
      const inPos=isMobile?`translate(${shift}%, 0)`:`translate(calc(-50% + ${shift}%), -50%)`;
      back.classList.add('active');
      back.style.opacity='0';
      const outgoing=front.animate(
        [{transform:base,opacity:1},{transform:outPos,opacity:0}],
        {duration:620,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}
      );
      const incoming=back.animate(
        [{transform:inPos,opacity:0},{transform:base,opacity:1}],
        {duration:680,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}
      );
      const typeX=isMobile?'0':'-50%';
      type.animate(
        [{opacity:0.22,transform:`translate(${typeX},14px)`},{opacity:0.96,transform:`translate(${typeX},0)`}],
        {duration:650,easing:'cubic-bezier(.22,1,.36,1)'}
      );
      current=next;
      textFor(next,true);
      Promise.allSettled([outgoing.finished,incoming.finished]).then(()=>{
        front.classList.remove('active');
        outgoing.cancel();incoming.cancel();
        back.style.opacity='';
        [front,back]=[back,front];
        busy=false;
        if(requested){const r=requested;requested=null;show(r.i,r.dir,r.manual)}
        else autoplay();
      });
    };
    if(back.complete&&back.naturalWidth>0)run();
    else{back.onload=run;back.onerror=()=>{busy=false;autoplay()}}
  }

  let io,sx=null,sy=null;
  const onKey=e=>{
    if(e.key==='ArrowLeft'){e.preventDefault();show(current-1,-1)}
    if(e.key==='ArrowRight'){e.preventDefault();show(current+1,1)}
  };
  const onTouchStart=e=>{sx=e.changedTouches[0].clientX;sy=e.changedTouches[0].clientY};
  const onTouchEnd=e=>{
    if(sx===null||sy===null)return;
    const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
    sx=null;sy=null;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4)show(current+(dx<0?1:-1),dx<0?1:-1);
  };
  const onReducedChange=()=>{if(reduced.matches)setPause(true);else autoplay()};

  if(hero&&$('#prevSlide')&&$('#nextSlide')){
    $('#prevSlide').onclick=()=>show(current-1,-1);
    $('#nextSlide').onclick=()=>show(current+1,1);
    btns.forEach((b,i)=>b.onclick=()=>show(i,i>=current?1:-1));
    const mt=$('#motionToggle');if(mt)mt.onclick=()=>setPause(!paused);
    if(reduced.matches)setPause(true);
    reduced.addEventListener?.('change',onReducedChange);
    document.addEventListener('visibilitychange',autoplay);
    io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;autoplay()},{threshold:.25});
    io.observe(hero);

    hero.addEventListener('keydown',onKey);
    hero.addEventListener('touchstart',onTouchStart,{passive:true});
    hero.addEventListener('touchend',onTouchEnd,{passive:true});
  }

  // Favorites wiring on hero + featured cards
  const toggleFavIdx=k=>{
    const favs=readFavorites();
    writeFavorites(favs.includes(k)?favs.filter(x=>x!==k):[...favs,k]);
  };
  if(heroFav)heroFav.onclick=()=>toggleFavIdx(String(slides[current].idx));
  document.querySelectorAll('.featured-fav').forEach(btn=>{
    btn.onclick=e=>{e.preventDefault();e.stopPropagation();toggleFavIdx(btn.dataset.favIdx)};
  });
  window.addEventListener('acl:favorites',syncFavUI);
  window.addEventListener('storage',syncFavUI);

  front.src=url(slides[0].idx);
  back.src=url(slides[1].idx);
  if(hero){
    textFor(0,false);
    autoplay();
  }else{
    syncFavUI();
  }

  // Quick Finder synced segmented pills
  const segBtns=[...document.querySelectorAll('.finder-seg')];
  const typeSel=$('#quickType');
  const quick=()=>({type:typeSel.value,seats:Number($('#quickSeats').value),rate:Number($('#quickRate').value)});
  function syncSegs(){
    const val=typeSel.value;
    segBtns.forEach(b=>{
      const match=b.dataset.quickSeg===val;
      b.classList.toggle('active',match);
      b.setAttribute('aria-pressed',match);
    });
  }
  function quickCount(){
    const a=quick();
    const n=vehicles.filter(c=>(!a.type||c.group===a.type)&&c.hourly_usd<=a.rate&&(!a.seats||c.max_seats!==null&&c.max_seats>=a.seats)).length;
    $('#quickCount').textContent='Show '+n+' '+(n===1?'vehicle':'vehicles');
    syncSegs();
  }
  segBtns.forEach(b=>b.onclick=()=>{
    typeSel.value=b.dataset.quickSeg;
    quickCount();
  });
  $('#finderForm').addEventListener('change',quickCount);
  $('#finderForm').onsubmit=e=>{
    e.preventDefault();
    const a=quick(),p=new URLSearchParams();
    if(a.type)p.set('type',a.type);
    if(a.seats)p.set('seats',a.seats);
    if(a.rate<450)p.set('max',a.rate);
    window.location.assign('/cars/'+(p.size?'?'+p.toString():''));
  };
  quickCount();

  // Featured collection category pills
  const featGrid=document.querySelector('.featured-grid');
  const featPills=[...document.querySelectorAll('.featured-pill')];
  const featCards=[...document.querySelectorAll('.featured-card')];
  featPills.forEach(pill=>pill.onclick=()=>{
    const group=pill.dataset.featFilter;
    let shown=0;
    featPills.forEach(p=>{
      const on=p===pill;
      p.classList.toggle('active',on);
      p.setAttribute('aria-pressed',on);
    });
    featCards.forEach(card=>{
      const showCard=group==='All'||card.dataset.featGroup===group;
      card.hidden=!showCard;
      if(showCard)shown++;
    });
    if(featGrid)featGrid.dataset.count=String(shown);
  });

  // Quick airport pickup presets in booking folio
  document.querySelectorAll('[data-airport]').forEach(btn=>btn.onclick=()=>{
    const inp=$('#pickup');
    if(inp){inp.value=btn.dataset.airport;inp.focus()}
  });

  // Concierge services search with dynamic match counts
  const search=$('#serviceSearch');
  const cats=[...document.querySelectorAll('.category')];
  const origMeta=cats.map(g=>{
    const s=g.querySelector('summary span');
    return{text:s?s.textContent:'',open:g.open};
  });
  search.oninput=()=>{
    const term=search.value.trim().toLowerCase();
    let visibleCount=0;
    cats.forEach((g,idx)=>{
      let n=0;
      g.querySelectorAll('.service-link').forEach(card=>{
        const match=card.textContent.toLowerCase().includes(term);
        card.hidden=!match;
        if(match)n++;
      });
      const badge=g.querySelector('summary span');
      g.hidden=!n;
      if(term){
        if(badge)badge.textContent=n+(n===1?' match':' matches');
        if(n)g.open=true;
      }else{
        if(badge)badge.textContent=origMeta[idx].text;
        g.open=origMeta[idx].open;
      }
      visibleCount+=n;
    });
    $('#noServices').hidden=visibleCount>0;
  };

  return()=>{
    clearTimeout(timer);
    cancelAnimationFrame(scrambleRaf);
    io?.disconnect();
    reduced.removeEventListener?.('change',onReducedChange);
    document.removeEventListener('visibilitychange',autoplay);
    window.removeEventListener('acl:favorites',syncFavUI);
    window.removeEventListener('storage',syncFavUI);
    if(hero){
      hero.removeEventListener('keydown',onKey);
      hero.removeEventListener('touchstart',onTouchStart);
      hero.removeEventListener('touchend',onTouchEnd);
    }
  };
}
