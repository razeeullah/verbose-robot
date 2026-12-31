'use client';
import {useEffect,useRef,useState} from 'react';
import {bookingURL} from '../lib/vehicles.js';

const STORAGE_KEY='acl-holiday-popup-dismissed-v1';
const FOCUSABLE='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export default function HolidayPopup(){
  const [open,setOpen]=useState(false);
  const modalRef=useRef(null);
  const closeBtnRef=useRef(null);
  const launcherRef=useRef(null);
  const openerRef=useRef(null);

  useEffect(()=>{
    try{
      if(window.sessionStorage.getItem(STORAGE_KEY)==='1')return;
    }catch{}
    let triggered=false;
    const onScroll=()=>{
      if(triggered)return;
      const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      if(window.scrollY/max>=0.4){
        triggered=true;
        window.removeEventListener('scroll',onScroll);
        openerRef.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
        setOpen(true);
      }
    };
    window.addEventListener('scroll',onScroll,{passive:true});
    return()=>window.removeEventListener('scroll',onScroll);
  },[]);

  useEffect(()=>{
    if(!open)return;
    closeBtnRef.current?.focus({preventScroll:true});
    const onKey=e=>{
      if(e.key==='Escape'){
        e.preventDefault();
        dismiss();
        return;
      }
      if(e.key==='Tab'&&modalRef.current){
        const items=[...modalRef.current.querySelectorAll(FOCUSABLE)].filter(el=>el.offsetParent!==null);
        if(!items.length)return;
        const first=items[0],last=items[items.length-1];
        if(e.shiftKey&&document.activeElement===first){
          e.preventDefault();
          last.focus();
        }else if(!e.shiftKey&&document.activeElement===last){
          e.preventDefault();
          first.focus();
        }
      }
    };
    const prevOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    document.addEventListener('keydown',onKey);
    return()=>{
      document.body.style.overflow=prevOverflow;
      document.removeEventListener('keydown',onKey);
    };
  },[open]);

  const openModal=()=>{
    openerRef.current=launcherRef.current;
    setOpen(true);
  };

  const dismiss=()=>{
    setOpen(false);
    try{window.sessionStorage.setItem(STORAGE_KEY,'1')}catch{}
    window.requestAnimationFrame(()=>{
      const target=openerRef.current&&openerRef.current.isConnected?openerRef.current:launcherRef.current;
      target?.focus({preventScroll:true});
    });
  };

  return (
    <>
      {!open&&(
        <button
          ref={launcherRef}
          type="button"
          className="holiday-launcher"
          onClick={openModal}
          aria-label="Open Christmas and New Year rides offer"
        >
          <span className="holiday-launcher-dot" aria-hidden="true"/>
          <span>Holiday &amp; NYE</span>
        </button>
      )}

      {open&&(
        <div
          className="holiday-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="holidayPopupTitle"
          onClick={e=>{if(e.target===e.currentTarget)dismiss()}}
        >
          <div ref={modalRef} className="holiday-modal grain-surface beam-card beam-card--ambient">
            <div className="holiday-glow" aria-hidden="true"/>
            <button
              ref={closeBtnRef}
              type="button"
              className="holiday-close"
              onClick={dismiss}
              aria-label="Close holiday offer popup"
            >
              ×
            </button>

            <p className="holiday-eyebrow">
              <span aria-hidden="true">✦</span> Christmas &amp; New Year
            </p>
            <h2 id="holidayPopupTitle">Holiday and New Year&apos;s Eve rides</h2>
            <p className="holiday-copy">
              Christmas lights tours, holiday parties and New Year&apos;s Eve. The best dates go first, so book early.
            </p>

            <div className="holiday-rates">
              <div className="holiday-rate-card">
                <span>SUVs from</span>
                <strong>$80<small>/hr</small></strong>
              </div>
              <div className="holiday-rate-card">
                <span>Stretch limos from</span>
                <strong>$250<small>/hr</small></strong>
              </div>
            </div>

            <div className="holiday-perks" aria-label="Included highlights">
              <span>Chauffeur included</span>
              <span>Groups up to 30</span>
              <span>Open 24/7</span>
            </div>

            <div className="holiday-actions">
              <a className="button primary" href={bookingURL}>
                Book your ride <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
              <a className="button glass" href="tel:+16468399790">
                Call (646) 839-9790
              </a>
            </div>

            <p className="holiday-trust">
              <span className="holiday-stars" role="img" aria-label="5 out of 5 stars">
                {[0,1,2,3,4].map(n=><svg key={n} width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"/></svg>)}
              </span>
              <span>279 Google reviews · Family-run since 2013</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
