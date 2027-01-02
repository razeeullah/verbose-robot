'use client';
import {useEffect,useState,useMemo} from 'react';
import {vehicles,getVehicle,vehicleURL,seatText,money,readFavorites,writeFavorites,hourlyEstimate,whatsappURL} from '../lib/vehicles.js';

const groups=[['SUV','SUVs'],['Sedan','Luxury sedans'],['Stretch','Stretch limousines'],['Group','Groups & specialty']];
const initial={q:'',types:[],max:450,seats:0,sort:'recommended',saved:false,view:'grid'};

function readQuery(){
  const p=new URLSearchParams(window.location.search),types=p.getAll('type').filter(x=>groups.some(g=>g[0]===x));
  return {
    q:p.get('q')||'',
    types,
    max:Math.max(80,Math.min(450,Number(p.get('max')||450)||450)),
    seats:Math.max(0,Math.min(30,Number(p.get('seats')||0)||0)),
    sort:['recommended','price-asc','price-desc','name'].includes(p.get('sort'))?p.get('sort'):'recommended',
    saved:p.get('saved')==='1',
    view:p.get('view')==='list'?'list':'grid'
  };
}

function toQuery(f){
  const p=new URLSearchParams();
  if(f.q.trim())p.set('q',f.q.trim());
  f.types.forEach(x=>p.append('type',x));
  if(f.max<450)p.set('max',f.max);
  if(f.seats)p.set('seats',f.seats);
  if(f.sort!=='recommended')p.set('sort',f.sort);
  if(f.saved)p.set('saved','1');
  if(f.view!=='grid')p.set('view',f.view);
  return p.toString();
}

export function VehicleCard({v,saved=false,onSave,selected=false,onCompare,interactive=true}){
  return (
    <article className="vehicle-card catalog-card-react beam-card">
      <div className="vehicle-photo">
        <div className="vehicle-tags"><span>{v.category}</span></div>
        {interactive&&(
          <button
            type="button"
            className={'favorite'+(saved?' saved':'')}
            aria-pressed={saved}
            aria-label={(saved?'Remove saved ':'Save ')+v.name}
            onClick={()=>onSave(v)}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill={saved?'currentColor':'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20.5s-7.5-4.7-9.5-9.5a5.5 5.5 0 0 1 9.5-4.2 5.5 5.5 0 0 1 9.5 4.2c-2 4.8-9.5 9.5-9.5 9.5z"/>
            </svg>
          </button>
        )}
        <a href={vehicleURL(v)} aria-label={'View '+v.name}>
          <img src={v.photo} alt={v.name} width="1344" height="756" loading={v.index<6?'eager':'lazy'} decoding="async"/>
        </a>
      </div>
      <div className="fleet-copy">
        <a href={vehicleURL(v)}><h3>{v.name}</h3></a>
        <div className="chips">
          <span>{seatText(v)}</span>
          <span>{v.minimum_hours?v.minimum_hours+'h minimum':'Chauffeur included'}</span>
          {v.index===0&&<span className="chip-accent">Starlight on request</span>}
        </div>
        <p className="vehicle-note">{v.tagline}</p>
        <div className="vehicle-bottom">
          <div className="price"><b>{money(v.hourly_usd)}</b><span>/ hr</span></div>
          {interactive&&(
            <label htmlFor={'compare-'+v.id} className={'compare-checkbox'+(selected?' is-selected':'')}>
              <input id={'compare-'+v.id} name={'compare-'+v.id} type="checkbox" checked={selected} onChange={()=>onCompare(v)}/> Compare
            </label>
          )}
        </div>
        <div className="vehicle-actions">
          <a className="vehicle-book" href={vehicleURL(v)}>View details</a>
          <a href={'/ride-estimator/?vehicle='+v.id} className="price-pick">Estimate</a>
        </div>
      </div>
    </article>
  );
}

export default function FleetCatalog(){
  const [f,setF]=useState(initial);
  const [ready,setReady]=useState(false);
  const [favorites,setFavorites]=useState([]);
  const [compare,setCompare]=useState([]);
  const [filterOpen,setFilterOpen]=useState(false);
  const [hours,setHours]=useState(2);
  const [estVehicleId,setEstVehicleId]=useState('');
  const [note,setNote]=useState('');

  useEffect(()=>{
    const refresh=()=>setFavorites(readFavorites());
    const sync=()=>setF(readQuery());
    sync();refresh();setReady(true);
    window.addEventListener('popstate',sync);
    window.addEventListener('storage',refresh);
    window.addEventListener('acl:favorites',refresh);
    return()=>{
      window.removeEventListener('popstate',sync);
      window.removeEventListener('storage',refresh);
      window.removeEventListener('acl:favorites',refresh);
    };
  },[]);

  useEffect(()=>{
    if(!ready)return;
    const q=toQuery(f);
    window.history.replaceState(null,'','/cars/'+(q?'?'+q:''));
  },[f,ready]);

  const patch=p=>setF(old=>({...old,...p}));
  const clear=()=>{setF({...initial});setNote('')};

  const matches=useMemo(()=>{
    const q=f.q.trim().toLowerCase();
    const list=vehicles.filter(v=>
      (!q||[v.name,v.category,v.tagline,v.description].join(' ').toLowerCase().includes(q))&&
      (!f.types.length||f.types.includes(v.group))&&
      v.hourly_usd<=f.max&&
      (!f.seats||(v.max_seats!==null&&v.max_seats>=f.seats))&&
      (!f.saved||favorites.includes(String(v.index)))
    );
    if(f.sort==='price-asc')list.sort((a,b)=>a.hourly_usd-b.hourly_usd);
    if(f.sort==='price-desc')list.sort((a,b)=>b.hourly_usd-a.hourly_usd);
    if(f.sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
    return list;
  },[f,favorites]);

  const toggleSave=v=>{
    const k=String(v.index),idx=favorites.includes(k),next=idx?favorites.filter(i=>i!==k):[...favorites,k];
    setFavorites(next);
    writeFavorites(next);
  };

  const toggleCompare=v=>{
    if(compare.includes(v.id)){
      setCompare(compare.filter(i=>i!==v.id));
      setNote('');
    }else if(compare.length<3){
      setCompare([...compare,v.id]);
      setNote('');
    }else{
      setNote('Choose up to three vehicles for comparison.');
    }
  };

  const chosen=getVehicle(estVehicleId)||matches[0]||vehicles[0];
  const estimate=hourlyEstimate(chosen,hours);

  return (
    <section className="fleet dedicated-catalog">
      <div className="catalog-heading">
        <div>
          <p className="eyebrow">The collection · 12 vehicles</p>
          <h1>Find your perfect <em>ride</em>.</h1>
          <p>Compare published hourly rates, group sizes and vehicle types.</p>
        </div>
        <label className="catalog-search" htmlFor="fleetSearch">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
          </svg>
          <input id="fleetSearch" name="fleetSearch" type="search" aria-label="Search fleet" placeholder="Search vehicle or brand" value={f.q} onChange={e=>patch({q:e.target.value})}/>
        </label>
      </div>

      <div className="catalog-layout">
        <aside className={'catalog-aside'+(filterOpen?' filter-open':'')}>
          <button type="button" className="mobile-filter" aria-expanded={filterOpen} aria-controls="filterControls" onClick={()=>setFilterOpen(!filterOpen)}>
            Filter vehicles <span>{filterOpen?'−':'+'}</span>
          </button>
          <div id="filterControls">
            <div className="filter-heading">
              <strong>Filters</strong>
              <button type="button" onClick={clear}>Clear all</button>
            </div>
            <fieldset>
              <legend>Vehicle type</legend>
              {groups.map(([id,label])=>(
                <label key={id} htmlFor={'fleetType-'+id}>
                  <input id={'fleetType-'+id} name={'fleetType-'+id} type="checkbox" checked={f.types.includes(id)} onChange={()=>patch({types:f.types.includes(id)?f.types.filter(x=>x!==id):[...f.types,id]})}/> {label}
                  <span>{vehicles.filter(v=>v.group===id).length}</span>
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>Maximum hourly rate</legend>
              <output>{money(f.max)} / hour</output>
              <input id="fleetMaxRate" name="fleetMaxRate" aria-label="Maximum hourly rate" type="range" min="80" max="450" step="5" value={f.max} onChange={e=>patch({max:+e.target.value})}/>
              <div className="range-ends"><span>$80</span><span>$450</span></div>
            </fieldset>
            <fieldset>
              <legend>Passengers</legend>
              <select id="fleetMinSeats" name="fleetMinSeats" aria-label="Minimum passengers" value={f.seats} onChange={e=>patch({seats:+e.target.value})}>
                <option value="0">Any group size</option>
                {[3,6,8,12,20,25].map(n=><option key={n} value={n}>{n} or more</option>)}
              </select>
              <p>Vehicles with unconfirmed seating are excluded when a minimum is selected.</p>
            </fieldset>
            <fieldset>
              <legend>Saved vehicles</legend>
              <label htmlFor="fleetSavedOnly"><input id="fleetSavedOnly" name="fleetSavedOnly" type="checkbox" checked={f.saved} onChange={e=>patch({saved:e.target.checked})}/> Show my favorites</label>
            </fieldset>
            <div className="filter-help">
              <b>Need help choosing?</b>
              <p>Tell dispatch your party size and luggage.</p>
              <div className="filter-help-actions">
                <a href="tel:+16468399790">(646) 839-9790</a>
                <a className="filter-help-wa" href={whatsappURL} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </div>
          </div>
        </aside>

        <div className="catalog-content">
          <div className="catalog-toolbar">
            <p role="status" aria-live="polite"><b>{matches.length}</b> {matches.length===1?'vehicle':'vehicles'}</p>
            <div className="toolbar-controls">
              <select id="fleetSort" name="fleetSort" aria-label="Sort vehicles" value={f.sort} onChange={e=>patch({sort:e.target.value})}>
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name">Vehicle name A–Z</option>
              </select>
              <button type="button" className={'view-btn'+(f.view==='grid'?' active':'')} aria-label="Grid view" aria-pressed={f.view==='grid'} onClick={()=>patch({view:'grid'})}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/>
                  <rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>
                </svg>
              </button>
              <button type="button" className={'view-btn'+(f.view==='list'?' active':'')} aria-label="List view" aria-pressed={f.view==='list'} onClick={()=>patch({view:'list'})}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
            </div>
          </div>

          {compare.length>0&&(
            <div className="compare-bar" role="status">
              <div>
                <b>{compare.length} selected for comparison</b>
                <p>{note||'Choose two or three vehicles to view side by side.'}</p>
              </div>
              <button type="button" className="button outline" onClick={()=>{setCompare([]);setNote('')}}>Clear</button>
              <a
                className={'button primary'+(compare.length<2?' disabled-link':'')}
                aria-disabled={compare.length<2}
                href={'/compare/?vehicles='+compare.join(',')}
                onClick={e=>{if(compare.length<2)e.preventDefault()}}
              >
                Compare {compare.length}
              </a>
            </div>
          )}

          {!matches.length?(
            <div className="no-results">
              <h3>No vehicles match.</h3>
              <p>Try a wider budget or another vehicle type.</p>
              <button type="button" className="button outline" onClick={clear}>Reset filters</button>
            </div>
          ):(
            <div className={'fleet-grid'+(f.view==='list'?' list-mode':'')}>
              {matches.map(v=>(
                <VehicleCard
                  key={v.id}
                  v={v}
                  saved={favorites.includes(String(v.index))}
                  selected={compare.includes(v.id)}
                  onSave={toggleSave}
                  onCompare={toggleCompare}
                />
              ))}
            </div>
          )}

          <div className="estimate-panel beam-card grain-surface">
            <div>
              <p className="eyebrow">Plan a ride</p>
              <h3>Estimate your hourly rate.</h3>
              <p>Based on {chosen.name}&apos;s listed {money(chosen.hourly_usd)}/hr rate.</p>
              <select
                id="fleetEstVehicle"
                name="fleetEstVehicle"
                className="estimate-panel-select"
                aria-label="Choose vehicle to estimate"
                value={chosen.id}
                onChange={e=>setEstVehicleId(e.target.value)}
              >
                {vehicles.map(v=>(
                  <option key={v.id} value={v.id}>{v.name} · {money(v.hourly_usd)}/hr</option>
                ))}
              </select>
            </div>
            <label className="estimate-form" htmlFor="catalogHours">
              <span className="estimate-form-head">
                <span>Requested hours</span>
                <output>{hours} {hours===1?'hr':'hrs'}</output>
              </span>
              <input id="catalogHours" name="catalogHours" aria-label="Hourly estimate duration" type="range" min="1" max="12" value={hours} onChange={e=>setHours(+e.target.value)}/>
            </label>
            <div className="estimate-total">
              <span>Estimated base fare</span>
              <strong>{money(estimate.total)}</strong>
              <small>
                {estimate.billed} billed {estimate.billed===1?'hour':'hours'}
                {estimate.billed>hours?` (${chosen.minimum_hours}h min applied)`:''}
              </small>
              <div className="estimate-total-actions">
                <a className="button primary" href={'/trip-planner/?vehicle='+chosen.id+'&type=hourly&hours='+estimate.billed}>Plan this ride</a>
                <a className="button glass" href={'/ride-estimator/?vehicle='+chosen.id+'&hours='+hours}>Full estimator</a>
              </div>
            </div>
          </div>

          <p className="footnote">Published rates in USD; taxes, tolls, gratuity and other charges are not included. Confirm vehicle and final price with dispatch.</p>
        </div>
      </div>
    </section>
  );
}
