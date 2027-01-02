'use client';
import {useEffect,useState} from 'react';
import {vehicles,getVehicle,seatText,money,hourlyEstimate,bookingURL} from '../lib/vehicles.js';

export default function RideEstimator(){
  const [id,setId]=useState(vehicles[0].id);
  const [hours,setHours]=useState(2);
  const [type,setType]=useState('hourly');
  const [pickup,setPickup]=useState('');
  const [dropoff,setDropoff]=useState('');
  const [ready,setReady]=useState(false);

  useEffect(()=>{
    const q=new URLSearchParams(window.location.search);
    const v=getVehicle(q.get('vehicle'));
    if(v)setId(v.id);
    const h=Number(q.get('hours'));
    if(h>=1&&h<=24)setHours(h);
    if(q.get('type')==='point-to-point')setType('point-to-point');
    if(q.get('pickup'))setPickup(q.get('pickup'));
    if(q.get('dropoff'))setDropoff(q.get('dropoff'));
    setReady(true);
  },[]);

  useEffect(()=>{
    if(!ready)return;
    const p=new URLSearchParams();
    p.set('vehicle',id);
    if(type==='hourly'){
      p.set('hours',String(hours));
    }else{
      p.set('type','point-to-point');
    }
    window.history.replaceState(null,'','/ride-estimator/?'+p.toString());
  },[id,hours,type,ready]);

  const v=getVehicle(id)||vehicles[0];
  const e=hourlyEstimate(v,hours);

  const plannerParams=new URLSearchParams({vehicle:v.id,type});
  if(type==='hourly')plannerParams.set('hours',String(e.billed));
  if(pickup.trim())plannerParams.set('pickup',pickup.trim());
  if(dropoff.trim())plannerParams.set('dropoff',dropoff.trim());
  const planner='/trip-planner/?'+plannerParams.toString();

  return (
    <div className="estimate-page-shell">
      <div className="calculator-dashboard beam-card">
        <div className="calculator-heading">
          <div>
            <p className="eyebrow">Trip type</p>
            <div className="pill-set" role="group" aria-label="Choose trip type">
              <button type="button" className={type==='hourly'?'selected':''} aria-pressed={type==='hourly'} onClick={()=>setType('hourly')}>Hourly chauffeur</button>
              <button type="button" className={type==='point-to-point'?'selected':''} aria-pressed={type==='point-to-point'} onClick={()=>setType('point-to-point')}>Point-to-point</button>
            </div>
          </div>
          <div className="calculator-result" aria-live="polite">
            <span>{type==='hourly'?'Estimated base fare':'Route-specific fare'}</span>
            <strong>{type==='hourly'?money(e.total):'Live quote'}</strong>
            {type==='hourly'
              ?<small>{e.billed} billed {e.billed===1?'hour':'hours'} · excludes fees</small>
              :<small>Priced by route, date &amp; vehicle</small>}
          </div>
        </div>

        <div className="calculator-car-stage">
          <div className="select-car">
            <label htmlFor="estVehicle">
              Choose a vehicle
              <select id="estVehicle" name="estVehicle" aria-label="Choose a vehicle" value={id} onChange={e=>setId(e.target.value)}>
                {vehicles.map(x=>(
                  <option key={x.id} value={x.id}>{x.name} · {money(x.hourly_usd)}/hr</option>
                ))}
              </select>
            </label>
            <h2>{v.name}</h2>
            <p>{seatText(v)} · {v.tagline}</p>
            <a className="text-link" href={'/cars/'+v.id+'/'}>Vehicle details</a>
          </div>
          <img src={v.photo} alt={v.name} width="1344" height="756" fetchPriority="high"/>
        </div>

        {type==='hourly'?(
          <>
            <div className="calculator-controls">
              <article>
                <span>Published hourly rate</span>
                <strong>{money(e.rate)}</strong>
                <small>USD per billable hour</small>
              </article>
              <article>
                <label htmlFor="estHours">Requested hours</label>
                <strong>{hours} <small>{hours===1?'hour':'hours'}</small></strong>
                <input id="estHours" name="estHours" aria-label="Requested hours" type="range" min="1" max="24" value={hours} onChange={e=>setHours(+e.target.value)}/>
                <div className="range-ends"><span>1 hour</span><span>24 hours</span></div>
              </article>
              <article>
                <span>Minimum hours</span>
                <strong>{v.minimum_hours?v.minimum_hours+'h':'Confirm'}</strong>
                <small>{v.minimum_hours?'Published vehicle minimum':'No specific minimum listed; confirm booking terms'}</small>
              </article>
            </div>
            <div className="calculator-breakdown">
              <h3>Estimate breakdown</h3>
              <dl>
                <div><dt>Vehicle</dt><dd>{v.name}</dd></div>
                <div><dt>Hourly rate</dt><dd>{money(e.rate)}</dd></div>
                <div><dt>Requested duration</dt><dd>{e.requested}h</dd></div>
                <div><dt>Billed duration</dt><dd>{e.billed}h {e.billed>e.requested?'(listed minimum)':''}</dd></div>
                <div><dt>Taxes, tolls and gratuity</dt><dd>Not included; confirm separately</dd></div>
                <div className="breakdown-total"><dt>Estimated base fare</dt><dd>{money(e.total)}</dd></div>
              </dl>
              <div className="calculator-cta">
                <a className="button primary" href={planner}>Plan this ride</a>
                <a className="button outline" href={bookingURL}>Check exact live rate</a>
              </div>
            </div>
          </>
        ):(
          <div className="calculator-breakdown">
            <h3>Get an exact route quote</h3>
            <p>Point-to-point pricing is quoted by pickup, drop-off, date, and vehicle rather than hourly rates. Enter your route below to carry it into the Trip Planner, or check instant live rates.</p>
            <div className="planner-fields" style={{marginBottom:'18px'}}>
              <div className="planner-field">
                <label htmlFor="estPickup">Pickup location (optional)</label>
                <input id="estPickup" type="text" placeholder="e.g., JFK International Airport" value={pickup} onChange={e=>setPickup(e.target.value)}/>
              </div>
              <div className="planner-field">
                <label htmlFor="estDropoff">Drop-off location (optional)</label>
                <input id="estDropoff" type="text" placeholder="e.g., Midtown Manhattan" value={dropoff} onChange={e=>setDropoff(e.target.value)}/>
              </div>
            </div>
            <div className="calculator-cta">
              <a className="button primary" href={planner}>Continue to Trip Planner</a>
              <a className="button outline" href={bookingURL}>Get live route rates</a>
            </div>
          </div>
        )}
      </div>
      <p className="source-note">Hourly base estimate in USD. Taxes, tolls, gratuity, and congestion charges are confirmed when you book or call dispatch at (646) 839-9790.</p>
    </div>
  );
}
