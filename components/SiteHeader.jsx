'use client';
import {useState,useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';
import {bookingURL} from '../lib/vehicles.js';

const navLinks=[
  ['Fleet','/cars/'],
  ['Services','/services/'],
  ['Private Aviation','/pickup-from-private-jets/'],
  ['Corporate','/corporate-travel/'],
  ['Plan a Ride','/trip-planner/'],
  ['FAQ','/faq/'],
  ['Contact','/contact-us/']
];

export default function SiteHeader({variant='default'}){
  const pathname=usePathname()||'/';
  const [open,setOpen]=useState(false);
  const shellRef=useRef(null);

  useEffect(()=>{
    setOpen(false);
  },[pathname]);

  useEffect(()=>{
    const outside=e=>{if(shellRef.current&&!shellRef.current.contains(e.target))setOpen(false)};
    const key=e=>{if(e.key==='Escape')setOpen(false)};
    document.addEventListener('pointerdown',outside);
    document.addEventListener('keydown',key);
    return()=>{
      document.removeEventListener('pointerdown',outside);
      document.removeEventListener('keydown',key);
    };
  },[]);

  return (
    <header className={'topbar site-header unified-header'+(variant==='luxe'?' luxe-header':'')}>
      <div className="scroll-progress-track" aria-hidden="true"><div className="scroll-progress-bar"/></div>
      <div ref={shellRef} className={'nav-shell'+(open?' is-open':'')}>
        <div className="nav-bar">
          <a href="/" className="brand brand--official" onClick={()=>setOpen(false)}>
            <img
              className="brand-logo"
              src="/images/brand/logo-ivory.png"
              width="1087"
              height="211"
              alt="All Comfort Limousine"
              decoding="async"
            />
          </a>
          <div className="nav-bar-right">
            <a className="nav-phone" href="tel:+16468399790">(646) 839-9790</a>
            <a className="nav-book" href={bookingURL}>Book a ride</a>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="siteNavigation"
              aria-label={open?'Close menu':'Open menu'}
              onClick={()=>setOpen(v=>!v)}
            >
              <span className="nav-toggle-lines" aria-hidden="true"><span/><span/></span>
              <span className="nav-toggle-label">{open?'Close':'Menu'}</span>
            </button>
          </div>
        </div>

        <div className="nav-panel-collapse" id="siteNavigation" aria-hidden={!open}>
          <div className="nav-panel-inner">
            <nav className="nav-panel-pad" aria-label="Primary navigation">
              <ul className="nav-links-list">
                {navLinks.map(([label,href],i)=>{
                  const active=href!=='/'&&pathname.startsWith(href);
                  return (
                    <li key={href} style={{'--i':i}}>
                      <a
                        href={href}
                        className={active?'is-active':undefined}
                        aria-current={active?'page':undefined}
                        tabIndex={open?0:-1}
                        onClick={()=>setOpen(false)}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
