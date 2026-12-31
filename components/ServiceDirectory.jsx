'use client';
import {useState} from 'react';
import data from '../lib/site-data.json';
const services=data.services,groups=[...new Set(services.map(s=>s.category))];
const path=s=>new URL(s.url).pathname;
export default function ServiceDirectory(){
  const [q,setQ]=useState(''),[group,setGroup]=useState('All');
  const query=q.trim();
  const active=services.filter(s=>(group==='All'||s.category===group)&&(!query||(s.name+' '+s.description).toLowerCase().includes(query.toLowerCase())));
  return <section className="service-directory-v5">
    <div className="directory-tools">
      <div className="pill-set" role="group" aria-label="Filter services by category">
        {['All',...groups].map(x=><button type="button" key={x} aria-pressed={group===x} className={group===x?'selected':''} onClick={()=>setGroup(x)}>{x}</button>)}
      </div>
      <label className="catalog-search" htmlFor="dirServiceSearch">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="dirServiceSearch" name="dirServiceSearch" aria-label="Search services" type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search airports, events, cities…"/>
      </label>
    </div>
    <p className="results-caption" role="status" aria-live="polite">{active.length} {active.length===1?'service':'services'}{group!=='All'?' in '+group:''}</p>
    {!active.length&&<div className="no-results">
      <h3>No matching services</h3>
      <p>{query?`Nothing matched “${query}”${group!=='All'?' in '+group:''}. Try a shorter term or browse every category.`:'No services match the selected filter.'}</p>
      <button type="button" className="button outline" onClick={()=>{setGroup('All');setQ('')}}>Clear filters</button>
    </div>}
    {groups.map(g=>{
      const list=active.filter(s=>s.category===g);
      return list.length>0?<section className="service-group" key={g}>
        <h2>{g}</h2>
        <div className="service-tiles">
          {list.map(s=><a className="service-profile beam-card" key={s.url} href={path(s)}>
            <span className="eyebrow">{g}</span>
            <h3>{s.name}</h3>
            <p>{s.description}</p>
            <span className="text-link">Explore service</span>
          </a>)}
        </div>
      </section>:null;
    })}
  </section>;
}
