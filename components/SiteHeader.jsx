'use client';
import {useState,useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';
import {bookingURL,readFavorites,whatsappURL} from '../lib/vehicles.js';

const navLinks=[
  ['Fleet','/cars/'],
  ['Services','/services/'],
  ['Airport','/airport-travel-meet-greet/'],
  ['Corporate','/corporate-travel/'],
  ['FAQ','/faq/'],
  ['Contact','/contact-us/']
];

export default function SiteHeader(){
  const pathname=usePathname()||'/';
  const [open,setOpen]=useState(false);
  const [count,setCount]=useState(0);
  const headerRef=useRef(null);

  useEffect(()=>{
    setOpen(false);
  },[pathname]);

  useEffect(()=>{
    const refresh=()=>setCount(readFavorites().length);
    refresh();
    const key=e=>{if(e.key==='Escape')setOpen(false)};
    const outside=e=>{if(headerRef.current&&!headerRef.current.contains(e.target))setOpen(false)};
    window.addEventListener('storage',refresh);
    window.addEventListener('acl:favorites',refresh);
    document.addEventListener('keydown',key);
    document.addEventListener('pointerdown',outside);
    return()=>{
      window.removeEventListener('storage',refresh);
      window.removeEventListener('acl:favorites',refresh);
      document.removeEventListener('keydown',key);
      document.removeEventListener('pointerdown',outside);
    };
  },[]);

  const isActive=href=>href==='/cars/'
    ?pathname.startsWith('/cars')||pathname.startsWith('/compare')
    :pathname.startsWith(href);

  return (
    <header ref={headerRef} className="site-header sticky-header north-header">
      <div className="scroll-progress-track" aria-hidden="true"><div className="scroll-progress-bar"/></div>
      <div className="sticky-header-inner">
        <a href="/" className="brand brand--official" onClick={()=>setOpen(false)} aria-label="All Comfort Limousine home">
          <img
            className="brand-logo brand-logo--dark"
            src="/images/brand/logo-obsidian.png"
            width="1087"
            height="211"
            alt="All Comfort Limousine"
            decoding="async"
          />
          <img
            className="brand-logo brand-logo--light"
            src="/images/brand/logo-ivory.png"
            width="1087"
            height="211"
            alt=""
            aria-hidden="true"
            decoding="async"
          />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map(([label,href])=>{
            const active=isActive(href);
            return (
              <a
                key={href}
                href={href}
                className={active?'desktop-nav-link is-active':'desktop-nav-link'}
                aria-current={active?'page':undefined}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <a className="header-icon-btn" href="tel:+16468399790" aria-label="Call dispatch at (646) 839-9790">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3H3C2 13 11 22 21 21V16L16 14L13 16Q9 14 8 11L10 8L8 3Z"/></svg>
          </a>
          <a className="header-icon-btn header-fav-btn" href="/cars/?saved=1" aria-label={count===1?'1 saved vehicle':count+' saved vehicles'}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.5-9.5a5.5 5.5 0 0 1 9.5-4.2 5.5 5.5 0 0 1 9.5 4.2c-2 4.8-9.5 9.5-9.5 9.5z"/></svg>
            {count>0&&<span className="header-fav-badge" aria-hidden="true">{count}</span>}
          </a>
          <a className="header-whatsapp" href={whatsappURL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
            <span>WhatsApp</span>
          </a>
          <a className="header-book-btn" href={bookingURL}>Book a ride</a>
          <button
            type="button"
            className="header-menu-btn"
            aria-expanded={open}
            aria-controls="mobileNavigation"
            aria-label={open?'Close menu':'Open menu'}
            onClick={()=>setOpen(v=>!v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open
                ?<><path d="M6 6l12 12"/><path d="M18 6L6 18"/></>
                :<><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>
              }
            </svg>
          </button>
        </div>
      </div>

      {open&&(
        <nav id="mobileNavigation" className="mobile-drawer" aria-label="Mobile navigation">
          {navLinks.map(([label,href])=>{
            const active=isActive(href);
            return (
              <a
                key={href}
                href={href}
                className={active?'mobile-drawer-link is-active':'mobile-drawer-link'}
                aria-current={active?'page':undefined}
                onClick={()=>setOpen(false)}
              >
                {label}
              </a>
            );
          })}
          <a className="mobile-drawer-phone" href="tel:+16468399790">Call (646) 839-9790</a>
          <a className="mobile-drawer-book" href={bookingURL}>Book a ride</a>
        </nav>
      )}
    </header>
  );
}
