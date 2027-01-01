'use client';
import {useEffect,useRef,useState} from 'react';
import {vehicles,getVehicle,seatText,money,hourlyEstimate,bookingURL,dispatchEmail,whatsappURL} from '../lib/vehicles.js';
const tripTypes=[['point-to-point','One-way / point-to-point'],['hourly','Hourly chauffeur'],['airport','Airport transfer'],['corporate','Corporate travel'],['event','Wedding or special event']];
const blank={type:'point-to-point',pickup:'',dropoff:'',date:'',time:'',hours:'2',passengers:'2',bags:'0',flight:'',childSeat:false,starlight:false,vehicle:'',name:'',email:'',phone:'',preferred:'Email',notes:'',ack:false};
const fieldLabels={
  tpPickup:'Pickup location',
  tpDropoff:'Drop-off location',
  tpDate:'Pickup date',
  tpTime:'Pickup time (ET)',
  tpName:'Your name',
  tpEmail:'Email address',
  tpPhone:'Phone number',
  tpAck:'Quote request acknowledgment'
};
function nyNow(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).replace(' ','T')}
export default function TripPlanner(){
  const [d,setD]=useState(blank),[step,setStep]=useState(0),[minDate,setMinDate]=useState(''),[fieldErrors,setFieldErrors]=useState({}),[error,setError]=useState(''),[copied,setCopied]=useState(false),[copyStatus,setCopyStatus]=useState('');
  const summaryRef=useRef(null);
  useEffect(()=>{const q=new URLSearchParams(window.location.search),v=getVehicle(q.get('vehicle')),type=q.get('type'),h=Number(q.get('hours'));setD(x=>({...x,vehicle:v?.id||'',type:tripTypes.some(t=>t[0]===type)?type:x.type,hours:h>=1&&h<=24?String(h):x.hours}));setMinDate(nyNow().slice(0,10))},[]);
  const selected=getVehicle(d.vehicle),hourly=d.type==='hourly',eligible=vehicles.filter(v=>v.max_seats===null||v.max_seats>=Number(d.passengers)),est=hourly&&selected?hourlyEstimate(selected,d.hours):null;
  const typeName=tripTypes.find(t=>t[0]===d.type)?.[1]||d.type;
  const summary=[typeName,'Pickup: '+d.pickup,...(d.dropoff?['Drop-off: '+d.dropoff]:[]),d.date+' '+d.time+' (New York time, ET)',(hourly?'Requested duration: '+d.hours+' hours':null),'Passengers: '+d.passengers,'Bags: '+d.bags,(d.flight?'Flight / FBO: '+d.flight:null),(d.childSeat?'Child-seat request: yes; confirm requirements and charge':null),(d.starlight?'Starlight Escalade request: yes; subject to dispatch confirmation':null),'Vehicle: '+(selected?.name||'Please recommend a vehicle'),(est?'Published hourly base estimate: '+money(est.total)+' (not final, excludes fees)':null),'Name: '+d.name,'Phone: '+(d.phone||'Not provided'),'Email: '+(d.email||'Not provided'),'Preferred reply: '+d.preferred,...(d.notes?['Additional notes: '+d.notes]:[])].filter(Boolean).join('\n');
  function update(k,v,errorId){
    setD(x=>({...x,[k]:v}));
    setError('');
    setCopied(false);
    setCopyStatus('');
    if(errorId&&fieldErrors[errorId]){setFieldErrors(prev=>{const next={...prev};delete next[errorId];return next})}
  }
  function validateStep(currentStep){
    const errs={};
    if(currentStep===0){
      if(!d.pickup.trim())errs.tpPickup='Enter a pickup address, hotel, or airport.';
      if(!hourly&&!d.dropoff.trim())errs.tpDropoff='Enter a drop-off destination.';
      if(!d.date)errs.tpDate='Choose a pickup date.';
      if(!d.time)errs.tpTime='Choose a pickup time (New York ET).';
      if(d.date&&d.time&&d.date+'T'+d.time<=nyNow())errs.tpDate='Choose a pickup date and time in the future (New York time).';
    }
    if(currentStep===2){
      if(!d.name.trim())errs.tpName='Enter your full name.';
      const emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim());
      if(d.preferred==='Email'&&!d.email.trim())errs.tpEmail='Enter your email address for dispatch reply.';
      else if(d.email.trim()&&!emailOk)errs.tpEmail='Enter a valid email address (for example, name@domain.com).';
      if(d.preferred==='Phone'&&!d.phone.trim())errs.tpPhone='Enter your phone number for dispatch reply.';
      if(!d.ack)errs.tpAck='Confirm that this is a quote request before reviewing.';
    }
    return errs;
  }
  function handleBlur(id,value){
    if(step===0&&id==='tpPickup'&&!value.trim())setFieldErrors(p=>({...p,tpPickup:'Enter a pickup address, hotel, or airport.'}));
    if(step===0&&id==='tpDropoff'&&!hourly&&!value.trim())setFieldErrors(p=>({...p,tpDropoff:'Enter a drop-off destination.'}));
    if(step===2&&id==='tpName'&&!value.trim())setFieldErrors(p=>({...p,tpName:'Enter your full name.'}));
    if(step===2&&id==='tpEmail'){
      if(d.preferred==='Email'&&!value.trim())setFieldErrors(p=>({...p,tpEmail:'Enter your email address for dispatch reply.'}));
      else if(value.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))setFieldErrors(p=>({...p,tpEmail:'Enter a valid email address (for example, name@domain.com).'}));
    }
    if(step===2&&id==='tpPhone'&&d.preferred==='Phone'&&!value.trim())setFieldErrors(p=>({...p,tpPhone:'Enter your phone number for dispatch reply.'}));
  }
  function advance(e){
    e.preventDefault();
    const errs=validateStep(step);
    const keys=Object.keys(errs);
    if(keys.length){
      setFieldErrors(errs);
      setError('Please review the highlighted fields below.');
      setTimeout(()=>summaryRef.current?.focus(),20);
      return;
    }
    if(step===0&&selected&&selected.max_seats!==null&&selected.max_seats<Number(d.passengers))setD(x=>({...x,vehicle:''}));
    setFieldErrors({});
    setError('');
    setStep(s=>s+1);
    setTimeout(()=>{const h=document.querySelector('#plannerHeading');h?.scrollIntoView({block:'start',behavior:'smooth'});h?.focus?.()},30);
  }
  function back(){setStep(s=>Math.max(0,s-1));setFieldErrors({});setError('')}
  const errKeys=Object.keys(fieldErrors);
  const draft='mailto:'+dispatchEmail+'?subject='+encodeURIComponent('All Comfort ride quote request')+'&body='+encodeURIComponent('Hello All Comfort dispatch,\n\nCould you please confirm vehicle availability and the final quote for this trip?\n\n'+summary+'\n\nThank you.');
  const waDraft=whatsappURL+'?text='+encodeURIComponent('Hello All Comfort dispatch,\n\nCould you please confirm vehicle availability and the final quote for this trip?\n\n'+summary);
  return <div className="planner-shell">
    <ol className="stepper" aria-label="Trip planning progress">
      {['Trip','Vehicle','Contact','Review'].map((label,i)=><li key={label} className={step===i?'current':step>i?'done':''} aria-current={step===i?'step':undefined}><span>{step>i?'✓':i+1}</span><b>{label}</b></li>)}
    </ol>
    <div className="planner-card beam-card">
      <div className="planner-intro">
        <p className="eyebrow">Step {step+1} of 4</p>
        <h2 id="plannerHeading" tabIndex={-1}>{['Tell us about your trip','Choose your vehicle','How can dispatch reach you?','Review your trip request'][step]}</h2>
        <p>{['Select your travel details. All pickup times use New York local time.','See published capacity and rates. Actual availability will be confirmed separately.','Your details stay within this form until you explicitly choose to open an email draft.','Review the trip before opening a draft, or continue to the existing online booking flow.'][step]}</p>
      </div>
      {step<3?<form onSubmit={advance} noValidate>
        {errKeys.length>0&&<div className="form-error-summary" role="alert" tabIndex={-1} ref={summaryRef}>
          <strong>{error||'Please review the highlighted fields:'}</strong>
          <ul>{errKeys.map(k=><li key={k}><a href={'#'+k}>{fieldLabels[k]||k}: {fieldErrors[k]}</a></li>)}</ul>
        </div>}
        {step===0&&<>
          <div className="pill-set trip-type-pills" role="group" aria-label="Trip type">
            {tripTypes.map(([id,label])=><button type="button" key={id} className={d.type===id?'selected':''} aria-pressed={d.type===id} onClick={()=>update('type',id)}>{label}</button>)}
          </div>
          <div className="planner-fields">
            <div className="planner-field">
              <label htmlFor="tpPickup">Pickup location</label>
              <input id="tpPickup" name="pickup" required autoComplete="street-address" value={d.pickup} aria-invalid={!!fieldErrors.tpPickup} aria-describedby={fieldErrors.tpPickup?'tpPickup-err':undefined} onChange={e=>update('pickup',e.target.value,'tpPickup')} onBlur={e=>handleBlur('tpPickup',e.target.value)} placeholder="Address, hotel or airport"/>
              {fieldErrors.tpPickup&&<p className="field-error" id="tpPickup-err">{fieldErrors.tpPickup}</p>}
            </div>
            <div className="planner-field">
              <label htmlFor="tpDropoff">{hourly?'Drop-off / planned stops (optional)':'Drop-off location'}</label>
              <input id="tpDropoff" name="dropoff" required={!hourly} value={d.dropoff} aria-invalid={!!fieldErrors.tpDropoff} aria-describedby={fieldErrors.tpDropoff?'tpDropoff-err':undefined} onChange={e=>update('dropoff',e.target.value,'tpDropoff')} onBlur={e=>handleBlur('tpDropoff',e.target.value)} placeholder="Destination"/>
              {fieldErrors.tpDropoff&&<p className="field-error" id="tpDropoff-err">{fieldErrors.tpDropoff}</p>}
            </div>
            <div className="planner-field">
              <label htmlFor="tpDate">Pickup date</label>
              <input id="tpDate" name="date" type="date" required min={minDate} value={d.date} aria-invalid={!!fieldErrors.tpDate} aria-describedby={fieldErrors.tpDate?'tpDate-err':undefined} onChange={e=>update('date',e.target.value,'tpDate')}/>
              {fieldErrors.tpDate&&<p className="field-error" id="tpDate-err">{fieldErrors.tpDate}</p>}
            </div>
            <div className="planner-field">
              <label htmlFor="tpTime">Pickup time (ET)</label>
              <input id="tpTime" name="time" type="time" required value={d.time} aria-invalid={!!fieldErrors.tpTime} aria-describedby={fieldErrors.tpTime?'tpTime-err':undefined} onChange={e=>update('time',e.target.value,'tpTime')}/>
              {fieldErrors.tpTime&&<p className="field-error" id="tpTime-err">{fieldErrors.tpTime}</p>}
            </div>
            <div className="planner-field">
              <label htmlFor="tpPassengers">Passengers</label>
              <select id="tpPassengers" name="passengers" value={d.passengers} onChange={e=>update('passengers',e.target.value)}>
                {Array.from({length:30},(_,i)=><option key={i+1}>{i+1}</option>)}
              </select>
            </div>
            <div className="planner-field">
              <label htmlFor="tpBags">Number of bags</label>
              <select id="tpBags" name="bags" value={d.bags} onChange={e=>update('bags',e.target.value)}>
                {Array.from({length:31},(_,i)=><option key={i}>{i}</option>)}
              </select>
            </div>
            {hourly&&<div className="planner-field">
              <label htmlFor="tpHours">Requested hours</label>
              <select id="tpHours" name="hours" value={d.hours} onChange={e=>update('hours',e.target.value)}>
                {Array.from({length:24},(_,i)=><option key={i+1}>{i+1}</option>)}
              </select>
            </div>}
            <div className="planner-field">
              <label htmlFor="tpFlight">Flight or FBO (optional)</label>
              <input id="tpFlight" name="flight" value={d.flight} onChange={e=>update('flight',e.target.value)} placeholder="Flight number / private terminal"/>
            </div>
          </div>
          <div className="extra-requests">
            <label htmlFor="tpChildSeat"><input id="tpChildSeat" name="childSeat" type="checkbox" checked={d.childSeat} onChange={e=>update('childSeat',e.target.checked)}/> Request child car seat (confirm charge and requirements)</label>
            <label htmlFor="tpStarlight"><input id="tpStarlight" name="starlight" type="checkbox" checked={d.starlight} onChange={e=>update('starlight',e.target.checked)}/> Request the starlight Escalade (not guaranteed)</label>
          </div>
        </>}
        {step===1&&<div className="planner-vehicle-grid" role="radiogroup" aria-label="Choose a vehicle">
          <label htmlFor="tpVehicleAuto" className={'planner-vehicle'+(!d.vehicle?' chosen':'')}>
            <input id="tpVehicleAuto" type="radio" name="vehicle" checked={!d.vehicle} onChange={()=>update('vehicle','')}/>
            <div className="planner-vehicle-img recommend-icon" aria-hidden="true">?</div>
            <div><b>Recommend a vehicle</b><p>Let dispatch match your party and luggage.</p></div>
          </label>
          {eligible.map(v=><label key={v.id} htmlFor={'tpVehicle-'+v.id} className={'planner-vehicle'+(d.vehicle===v.id?' chosen':'')}>
            <input id={'tpVehicle-'+v.id} type="radio" name="vehicle" checked={d.vehicle===v.id} onChange={()=>update('vehicle',v.id)}/>
            <div className="planner-vehicle-img"><img src={v.photo} alt={v.name} width="1344" height="756" loading="lazy"/></div>
            <div><b>{v.name}</b><p>{seatText(v)} · {money(v.hourly_usd)}/hr</p>{v.minimum_hours&&<small>{v.minimum_hours}h listed minimum</small>}</div>
          </label>)}
        </div>}
        {step===2&&<>
          <div className="planner-fields">
            <div className="planner-field">
              <label htmlFor="tpName">Your name</label>
              <input id="tpName" name="name" required autoComplete="name" value={d.name} aria-invalid={!!fieldErrors.tpName} aria-describedby={fieldErrors.tpName?'tpName-err':undefined} onChange={e=>update('name',e.target.value,'tpName')} onBlur={e=>handleBlur('tpName',e.target.value)}/>
              {fieldErrors.tpName&&<p className="field-error" id="tpName-err">{fieldErrors.tpName}</p>}
            </div>
            <div className="planner-field">
              <label htmlFor="tpPreferred">Preferred contact</label>
              <select id="tpPreferred" name="preferred" value={d.preferred} onChange={e=>update('preferred',e.target.value)}>
                <option>Email</option><option>Phone</option>
              </select>
            </div>
            <div className="planner-field">
              <label htmlFor="tpEmail">Email{d.preferred==='Phone'?' (optional)':''}</label>
              <input id="tpEmail" name="email" required={d.preferred==='Email'} type="email" autoComplete="email" value={d.email} aria-invalid={!!fieldErrors.tpEmail} aria-describedby={fieldErrors.tpEmail?'tpEmail-err':undefined} onChange={e=>update('email',e.target.value,'tpEmail')} onBlur={e=>handleBlur('tpEmail',e.target.value)}/>
              {fieldErrors.tpEmail&&<p className="field-error" id="tpEmail-err">{fieldErrors.tpEmail}</p>}
            </div>
            <div className="planner-field">
              <label htmlFor="tpPhone">Phone{d.preferred==='Email'?' (optional)':''}</label>
              <input id="tpPhone" name="phone" required={d.preferred==='Phone'} type="tel" autoComplete="tel" value={d.phone} aria-invalid={!!fieldErrors.tpPhone} aria-describedby={fieldErrors.tpPhone?'tpPhone-err':undefined} onChange={e=>update('phone',e.target.value,'tpPhone')} onBlur={e=>handleBlur('tpPhone',e.target.value)}/>
              {fieldErrors.tpPhone&&<p className="field-error" id="tpPhone-err">{fieldErrors.tpPhone}</p>}
            </div>
            <div className="planner-field full-field">
              <label htmlFor="tpNotes">Additional instructions (optional)</label>
              <textarea id="tpNotes" name="notes" rows="4" value={d.notes} onChange={e=>update('notes',e.target.value)} placeholder="Stops, luggage or accessibility needs"/>
            </div>
          </div>
          <label htmlFor="tpAck" className="consent-note">
            <input id="tpAck" name="ack" type="checkbox" required checked={d.ack} aria-invalid={!!fieldErrors.tpAck} aria-describedby={fieldErrors.tpAck?'tpAck-err':undefined} onChange={e=>update('ack',e.target.checked,'tpAck')}/> I understand this is a quote request, not a confirmed reservation. No details are sent until I choose to open and send a draft myself.
          </label>
          {fieldErrors.tpAck&&<p className="field-error" id="tpAck-err">{fieldErrors.tpAck}</p>}
        </>}
        <div className="planner-actions">
          {step>0&&<button type="button" className="button outline" onClick={back}>Back</button>}
          <button type="submit" className="button primary">{step===2?'Review request':'Continue'}</button>
          <span>No booking is submitted here.</span>
        </div>
      </form>:<div className="planner-review">
        <div className="review-grid">
          <div>
            <h3>Trip details</h3>
            <dl>
              <div><dt>Ride type</dt><dd>{typeName}</dd></div>
              <div><dt>Pickup</dt><dd>{d.pickup}</dd></div>
              {d.dropoff&&<div><dt>Drop-off</dt><dd>{d.dropoff}</dd></div>}
              <div><dt>Date &amp; time</dt><dd>{d.date} · {d.time} ET</dd></div>
              <div><dt>Travelers / bags</dt><dd>{d.passengers} / {d.bags}</dd></div>
              <div><dt>Contact</dt><dd>{d.name} · {d.preferred==='Email'?d.email:d.phone}</dd></div>
            </dl>
          </div>
          <div className="review-vehicle">
            {selected&&<img src={selected.photo} alt={selected.name} width="1344" height="756" loading="lazy" decoding="async"/>}
            <h3>{selected?.name||'Request a recommendation'}</h3>
            {est&&<><strong>{money(est.total)}</strong><p>{est.billed} billed hours · base estimate only</p></>}
            <p>Vehicle and final price require confirmation from dispatch.</p>
          </div>
        </div>
        <details className="request-preview"><summary>Review the exact email draft</summary><pre>{summary}</pre></details>
        <div className="planner-actions">
          <button type="button" className="button outline" onClick={back}>Edit contact details</button>
          <a className="button primary" href={draft}>Open email draft</a>
          <a className="button outline" href={waDraft} target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
          <a className="button outline" href={bookingURL}>Official online booking</a>
          <button type="button" className="text-link" onClick={async()=>{try{await navigator.clipboard.writeText(summary);setCopied(true);setCopyStatus('Trip details copied to clipboard.');setError('')}catch{setCopied(false);setCopyStatus('');setError('Copy unavailable; select the text in the draft preview.')}}}>{copied?'Copied':'Copy trip details'}</button>
        </div>
        <span className="sr-only" aria-live="polite">{copyStatus}</span>
        {error&&<p className="form-error" role="alert">{error}</p>}
        <p className="source-note">Opening a draft does not send anything automatically. The ride is not booked until confirmed by the official operator.</p>
      </div>}
    </div>
  </div>;
}
