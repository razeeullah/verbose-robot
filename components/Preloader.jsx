'use client';
import {useEffect,useState} from 'react';

const KEY='acl-preloader-seen';

export default function Preloader(){
  const [phase,setPhase]=useState('idle');

  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced)return;
    try{
      if(window.sessionStorage.getItem(KEY)==='1')return;
      window.sessionStorage.setItem(KEY,'1');
    }catch{}
    setPhase('show');
    const t1=window.setTimeout(()=>setPhase('exit'),480);
    const t2=window.setTimeout(()=>setPhase('done'),1050);
    return()=>{
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  },[]);

  if(phase==='idle'||phase==='done')return null;

  return (
    <div className={'acl-preloader'+(phase==='exit'?' is-exiting':'')} aria-hidden="true">
      <div className="acl-preloader-mark">
        <span className="acl-preloader-monogram">AC</span>
        <span className="acl-preloader-rule"/>
        <span className="acl-preloader-sub">New York · Est. 2013</span>
      </div>
    </div>
  );
}
