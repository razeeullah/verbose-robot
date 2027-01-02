'use client';
import {useEffect,useRef,useState} from 'react';
import {vehicles,getVehicle,seatText,money,hourlyEstimate,bookingURL,dispatchEmail,whatsappURL} from '../lib/vehicles.js';

const tripTypes=[
  ['point-to-point','One-way / point-to-point'],
  ['hourly','Hourly chauffeur'],
  ['airport','Airport transfer'],
  ['corporate','Corporate travel'],
  ['event','Wedding or special event']
];

const airportChips=[
  ['JFK','JFK International Airport'],
  ['LGA','LaGuardia Airport'],
  ['EWR','Newark Liberty International Airport'],
  ['TEB','Teterboro Airport']
];

const DRAFT_KEY='acl-trip-planner-draft-v1';

const blank={
  type:'point-to-point',
  pickup:'',
  dropoff:'',
  date:'',
  time:'',
  hours:'2',
  passengers:'2',
  bags:'0',
  flight:'',
  childSeat:false,
  starlight:false,
  vehicle:'',
  name:'',
  email:'',
  phone:'',
  preferred:'Email',
  notes:'',
  ack:false
};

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

function nyNow(){
  return new Intl.DateTimeFormat('sv-SE',{
    timeZone:'America/New_York',
    year:'numeric',
    month:'2-digit',
    day:'2-digit',
    hour:'2-digit',
    minute:'2-digit',
    hourCycle:'h23'
  }).format(new Date()).replace(' ','T');
}

export default function TripPlanner(){
  const [d,setD]=useState(blank);
  const [step,setStep]=useState(0);
  const [maxStep,setMaxStep]=useState(0);
  const [minDate,setMinDate]=useState('');
  const [fieldErrors,setFieldErrors]=useState({});
  const [error,setError]=useState('');
  const [copied,setCopied]=useState(false);
  const [actionBanner,setActionBanner]=useState('');
  const [hydrated,setHydrated]=useState(false);
  const summaryRef=useRef(null);
  const shellRef=useRef(null);

  useEffect(()=>{
    const q=new URLSearchParams(window.location.search);
    let restored={};
    try{
      const raw=window.sessionStorage.getItem(DRAFT_KEY);
      if(raw)restored=JSON.parse(raw)||{};
    }catch{}

    const hasUrlOverrides=['vehicle','type','hours','pickup','dropoff','date','time','passengers','bags','flight'].some(k=>q.has(k));
    const base={...blank,...(restored&&typeof restored==='object'?restored:{})};
    const v=getVehicle(q.get('vehicle'));
    const type=q.get('type');
    const h=Number(q.get('hours'));
    const pax=Number(q.get('passengers'));
    const bags=Number(q.get('bags'));

    setD({
      ...base,
      ...(v?{vehicle:v.id}:{}),
      ...(tripTypes.some(t=>t[0]===type)?{type}:{}),
      ...(h>=1&&h<=24?{hours:String(h)}:{}),
      ...(q.get('pickup')?{pickup:q.get('pickup')}:{}),
      ...(q.get('dropoff')?{dropoff:q.get('dropoff')}:{}),
      ...(q.get('date')?{date:q.get('date')}:{}),
      ...(q.get('time')?{time:q.get('time')}:{}),
      ...(pax>=1&&pax<=30?{passengers:String(pax)}:{}),
      ...(q.has('bags')&&bags>=0&&bags<=30?{bags:String(bags)}:{}),
      ...(q.get('flight')?{flight:q.get('flight')}:{}),
      ...(hasUrlOverrides?{ack:false}:{})
    });
    setMinDate(nyNow().slice(0,10));
    setHydrated(true);
  },[]);

  useEffect(()=>{
    if(!hydrated)return;
    try{
      window.sessionStorage.setItem(DRAFT_KEY,JSON.stringify(d));
    }catch{}
  },[d,hydrated]);

  const selected=getVehicle(d.vehicle);
  const hourly=d.type==='hourly';
  const paxNum=Number(d.passengers)||1;
  const eligible=vehicles.filter(v=>v.max_seats===null||v.max_seats>=paxNum);
  const est=hourly&&selected?hourlyEstimate(selected,d.hours):null;
  const typeName=tripTypes.find(t=>t[0]===d.type)?.[1]||d.type;

  const summary=[
    typeName,
    'Pickup: '+d.pickup.trim(),
    ...(d.dropoff.trim()?['Drop-off: '+d.dropoff.trim()]:[]),
    d.date+' '+d.time+' (New York time, ET)',
    ...(hourly?['Requested duration: '+d.hours+' '+(Number(d.hours)===1?'hour':'hours')]:[]),
    'Passengers: '+d.passengers,
    'Bags: '+d.bags,
    ...(d.flight.trim()?['Flight / FBO: '+d.flight.trim()]:[]),
    ...(d.childSeat?['Child-seat request: yes; confirm requirements and $25/seat fee']:[]),
    ...(d.starlight?['Starlight Escalade request: yes; subject to dispatch confirmation']:[]),
    'Vehicle: '+(selected?.name||'Please recommend a vehicle'),
    ...(est?['Published hourly base estimate: '+money(est.total)+' ('+est.billed+'h billed, excludes fees)']:[]),
    'Name: '+d.name.trim(),
    'Phone: '+(d.phone.trim()||'Not provided'),
    'Email: '+(d.email.trim()||'Not provided'),
    'Preferred reply: '+d.preferred,
    ...(d.notes.trim()?['Additional notes: '+d.notes.trim()]:[])
  ].join('\n');

  function validateSingle(id,stateObj){
    const s=stateObj;
    const isHourly=s.type==='hourly';
    const now=nyNow();
    switch(id){
      case 'tpPickup':
        return !s.pickup.trim()?'Enter a pickup address, hotel, or airport.':'';
      case 'tpDropoff':
        return !isHourly&&!s.dropoff.trim()?'Enter a drop-off destination.':'';
      case 'tpDate':
        if(!s.date)return 'Choose a pickup date.';
        if(s.time&&s.date+'T'+s.time<=now&&s.date!==now.slice(0,10))return 'Choose a pickup date in the future.';
        return '';
      case 'tpTime':
        if(!s.time)return 'Choose a pickup time (New York ET).';
        if(s.date&&s.date+'T'+s.time<=now&&s.date===now.slice(0,10))return 'Choose a future pickup time in New York (ET).';
        return '';
      case 'tpName':
        return !s.name.trim()?'Enter your full name.':'';
      case 'tpEmail': {
        const email=s.email.trim();
        const emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if(s.preferred==='Email'&&!email)return 'Enter your email address for dispatch reply.';
        if(email&&!emailOk)return 'Enter a valid email address (for example, name@domain.com).';
        return '';
      }
      case 'tpPhone':
        return s.preferred==='Phone'&&!s.phone.trim()?'Enter your phone number for dispatch reply.':'';
      case 'tpAck':
        return !s.ack?'Confirm that this is a quote request before reviewing.':'';
      default:
        return '';
    }
  }

  function update(k,v,errorId){
    const next={...d,[k]:v};
    setD(next);
    setError('');
    setCopied(false);
    setActionBanner('');

    setFieldErrors(prev=>{
      const updated={...prev};
      if(errorId&&updated[errorId]){
        const msg=validateSingle(errorId,next);
        if(msg)updated[errorId]=msg;
        else delete updated[errorId];
      }
      if((k==='date'||k==='time')&&(updated.tpDate||updated.tpTime)){
        const dErr=validateSingle('tpDate',next);
        const tErr=validateSingle('tpTime',next);
        if(dErr)updated.tpDate=dErr;else delete updated.tpDate;
        if(tErr)updated.tpTime=tErr;else delete updated.tpTime;
      }
      if(k==='preferred'){
        const eErr=validateSingle('tpEmail',next);
        const pErr=validateSingle('tpPhone',next);
        if(eErr&&updated.tpEmail)updated.tpEmail=eErr;else delete updated.tpEmail;
        if(pErr&&updated.tpPhone)updated.tpPhone=pErr;else delete updated.tpPhone;
      }
      if(k==='type'&&next.type==='hourly'){
        delete updated.tpDropoff;
      }
      return updated;
    });
  }

  function validateStep(currentStep){
    const errs={};
    if(currentStep===0){
      for(const id of ['tpPickup','tpDropoff','tpDate','tpTime']){
        const msg=validateSingle(id,d);
        if(msg)errs[id]=msg;
      }
      const now=nyNow();
      if(d.date&&d.time&&d.date+'T'+d.time<=now&&!errs.tpDate&&!errs.tpTime){
        if(d.date===now.slice(0,10))errs.tpTime='Choose a future pickup time in New York (ET).';
        else errs.tpDate='Choose a pickup date in the future.';
      }
    }
    if(currentStep===2){
      for(const id of ['tpName','tpEmail','tpPhone','tpAck']){
        const msg=validateSingle(id,d);
        if(msg)errs[id]=msg;
      }
    }
    return errs;
  }

  function handleBlur(id){
    const msg=validateSingle(id,d);
    if(msg){
      setFieldErrors(p=>({...p,[id]:msg}));
    }
  }

  function scrollStepTop(){
    setTimeout(()=>{
      const shell=shellRef.current;
      if(shell){
        const top=shell.getBoundingClientRect().top+window.scrollY-96;
        window.scrollTo({top:Math.max(0,top),behavior:'smooth'});
      }
      document.querySelector('#plannerHeading')?.focus?.({preventScroll:true});
    },30);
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
    if(step===0&&selected&&selected.max_seats!==null&&selected.max_seats<paxNum){
      setD(x=>({...x,vehicle:''}));
    }
    setFieldErrors({});
    setError('');
    const nextStep=step+1;
    setStep(nextStep);
    setMaxStep(m=>Math.max(m,nextStep));
    scrollStepTop();
  }

  function goToStep(targetStep){
    if(targetStep<=maxStep&&targetStep!==step){
      setStep(targetStep);
      setFieldErrors({});
      setError('');
      scrollStepTop();
    }
  }

  function resetDraft(){
    setD(blank);
    setStep(0);
    setMaxStep(0);
    setFieldErrors({});
    setError('');
    setActionBanner('');
    setCopied(false);
    try{window.sessionStorage.removeItem(DRAFT_KEY)}catch{}
  }

  const fillAirport=fullName=>{
    if(!d.pickup.trim()||(hourly||d.dropoff.trim())){
      update('pickup',fullName,'tpPickup');
    }else{
      update('dropoff',fullName,'tpDropoff');
    }
  };

  const swapRoute=()=>{
    setD(x=>({...x,pickup:x.dropoff,dropoff:x.pickup}));
    setFieldErrors(p=>{const n={...p};delete n.tpPickup;delete n.tpDropoff;return n});
  };

  const errKeys=Object.keys(fieldErrors);
  const draft='mailto:'+dispatchEmail+'?subject='+encodeURIComponent('All Comfort ride quote request')+'&body='+encodeURIComponent('Hello All Comfort dispatch,\n\nCould you please confirm vehicle availability and the final quote for this trip?\n\n'+summary+'\n\nThank you.');
  const waDraft=whatsappURL+'?text='+encodeURIComponent('Hello All Comfort dispatch,\n\nCould you please confirm vehicle availability and the final quote for this trip?\n\n'+summary);

  const hasSavedInfo=Boolean(d.pickup||d.dropoff||d.date||d.vehicle||d.name);

  return (
    <div className="planner-shell" ref={shellRef}>
      <ol className="stepper" aria-label="Trip planning progress">
        {['Trip','Vehicle','Contact','Review'].map((label,i)=>{
          const isCurrent=step===i;
          const isDone=step>i||(i<=maxStep&&!isCurrent);
          return (
            <li key={label} className={isCurrent?'current':isDone?'done':''} aria-current={isCurrent?'step':undefined}>
              {isDone&&!isCurrent?(
                <button type="button" className="stepper-btn" onClick={()=>goToStep(i)}>
                  <span>{step>i?'✓':i+1}</span>
                  <b>{label}</b>
                </button>
              ):(
                <>
                  <span>{step>i?'✓':i+1}</span>
                  <b>{label}</b>
                </>
              )}
            </li>
          );
        })}
      </ol>

      <div className="planner-card beam-card">
        {hasSavedInfo&&step>0&&(
          <div className="planner-context-bar" aria-label="Current trip summary">
            <div className="planner-context-items">
              <strong>{typeName}</strong>
              {d.pickup&&<span>{d.pickup}{!hourly&&d.dropoff?` → ${d.dropoff}`:hourly?` · ${d.hours}h`:''}</span>}
              {d.date&&d.time&&<span>{d.date} · {d.time} ET</span>}
              <span>{d.passengers} pax</span>
              {selected&&<span>· {selected.name}</span>}
            </div>
            <button type="button" className="planner-reset-btn" onClick={resetDraft}>Start over</button>
          </div>
        )}

        <div className="planner-intro">
          <p className="eyebrow">Step {step+1} of 4</p>
          <h2 id="plannerHeading" tabIndex={-1}>
            {['Tell us about your trip','Choose your vehicle','How can dispatch reach you?','Review your trip request'][step]}
          </h2>
          <p>
            {[
              'Select your travel details. All pickup times use New York local time.',
              'See published capacity and rates. Actual availability will be confirmed separately.',
              'Your details stay in this form until you explicitly choose to open an email or WhatsApp draft.',
              'Review your trip before sending a draft to dispatch, or continue to live online booking.'
            ][step]}
          </p>
        </div>

        {step<3?(
          <form onSubmit={advance} noValidate>
            {errKeys.length>0&&(
              <div className="form-error-summary" role="alert" tabIndex={-1} ref={summaryRef}>
                <strong>{error||'Please review the highlighted fields:'}</strong>
                <ul>{errKeys.map(k=><li key={k}><a href={'#'+k}>{fieldLabels[k]||k}: {fieldErrors[k]}</a></li>)}</ul>
              </div>
            )}

            {step===0&&(
              <>
                <div className="pill-set trip-type-pills" role="group" aria-label="Trip type">
                  {tripTypes.map(([id,label])=>(
                    <button type="button" key={id} className={d.type===id?'selected':''} aria-pressed={d.type===id} onClick={()=>update('type',id)}>
                      {label}
                    </button>
                  ))}
                </div>

                <div className="planner-presets-row">
                  <div className="planner-airport-chips" aria-label="Quick airport fill">
                    <span>Airports</span>
                    {airportChips.map(([code,full])=>(
                      <button key={code} type="button" className="planner-chip-btn" onClick={()=>fillAirport(full)}>
                        {code}
                      </button>
                    ))}
                  </div>
                  {!hourly&&(
                    <button type="button" className="planner-swap-btn" onClick={swapRoute}>
                      ⇄ Swap pickup &amp; drop-off
                    </button>
                  )}
                </div>

                <div className="planner-fields">
                  <div className="planner-field">
                    <label htmlFor="tpPickup">Pickup location *</label>
                    <input
                      id="tpPickup"
                      name="pickup"
                      required
                      autoComplete="street-address"
                      list="plannerAirports"
                      value={d.pickup}
                      aria-invalid={!!fieldErrors.tpPickup}
                      aria-describedby={fieldErrors.tpPickup?'tpPickup-err':undefined}
                      onChange={e=>update('pickup',e.target.value,'tpPickup')}
                      onBlur={()=>handleBlur('tpPickup')}
                      placeholder="Address, hotel or airport"
                    />
                    {fieldErrors.tpPickup&&<p className="field-error" id="tpPickup-err">{fieldErrors.tpPickup}</p>}
                  </div>

                  <div className="planner-field">
                    <label htmlFor="tpDropoff">{hourly?'Drop-off / planned stops (optional)':'Drop-off location *'}</label>
                    <input
                      id="tpDropoff"
                      name="dropoff"
                      required={!hourly}
                      list="plannerAirports"
                      value={d.dropoff}
                      aria-invalid={!!fieldErrors.tpDropoff}
                      aria-describedby={fieldErrors.tpDropoff?'tpDropoff-err':undefined}
                      onChange={e=>update('dropoff',e.target.value,'tpDropoff')}
                      onBlur={()=>handleBlur('tpDropoff')}
                      placeholder={hourly?'Optional final drop-off':'Destination address or airport'}
                    />
                    {fieldErrors.tpDropoff&&<p className="field-error" id="tpDropoff-err">{fieldErrors.tpDropoff}</p>}
                  </div>

                  <div className="planner-field">
                    <label htmlFor="tpDate">Pickup date *</label>
                    <input
                      id="tpDate"
                      name="date"
                      type="date"
                      required
                      min={minDate}
                      value={d.date}
                      aria-invalid={!!fieldErrors.tpDate}
                      aria-describedby={fieldErrors.tpDate?'tpDate-err':undefined}
                      onChange={e=>update('date',e.target.value,'tpDate')}
                    />
                    {fieldErrors.tpDate&&<p className="field-error" id="tpDate-err">{fieldErrors.tpDate}</p>}
                  </div>

                  <div className="planner-field">
                    <label htmlFor="tpTime">Pickup time (ET) *</label>
                    <input
                      id="tpTime"
                      name="time"
                      type="time"
                      required
                      value={d.time}
                      aria-invalid={!!fieldErrors.tpTime}
                      aria-describedby={fieldErrors.tpTime?'tpTime-err':undefined}
                      onChange={e=>update('time',e.target.value,'tpTime')}
                    />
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

                  {hourly&&(
                    <div className="planner-field">
                      <label htmlFor="tpHours">Requested hours</label>
                      <select id="tpHours" name="hours" value={d.hours} onChange={e=>update('hours',e.target.value)}>
                        {Array.from({length:24},(_,i)=><option key={i+1} value={String(i+1)}>{i+1} {i===0?'hour':'hours'}</option>)}
                      </select>
                    </div>
                  )}

                  <div className="planner-field">
                    <label htmlFor="tpFlight">{d.type==='airport'?'Flight number or FBO terminal':'Flight or FBO (optional)'}</label>
                    <input
                      id="tpFlight"
                      name="flight"
                      value={d.flight}
                      onChange={e=>update('flight',e.target.value)}
                      placeholder="e.g., AA 104 or Signature TEB"
                    />
                  </div>
                </div>

                <datalist id="plannerAirports">
                  <option>JFK International Airport</option>
                  <option>LaGuardia Airport</option>
                  <option>Newark Liberty International Airport</option>
                  <option>Teterboro Airport</option>
                  <option>Westchester County Airport (HPN)</option>
                </datalist>

                <div className="extra-requests">
                  <label htmlFor="tpChildSeat">
                    <input id="tpChildSeat" name="childSeat" type="checkbox" checked={d.childSeat} onChange={e=>update('childSeat',e.target.checked)}/>
                    Request child car seat ($25 per seat listed; confirm requirements with dispatch)
                  </label>
                  <label htmlFor="tpStarlight">
                    <input id="tpStarlight" name="starlight" type="checkbox" checked={d.starlight} onChange={e=>update('starlight',e.target.checked)}/>
                    Request the starlight Escalade (subject to dispatch confirmation)
                  </label>
                </div>
              </>
            )}

            {step===1&&(
              <>
                {eligible.length<vehicles.length&&(
                  <div className="planner-filter-note" role="status">
                    Showing {eligible.length} of {vehicles.length} vehicles able to carry {paxNum}+ passengers ({vehicles.length-eligible.length} smaller vehicles hidden).
                    <button type="button" onClick={()=>update('passengers','2')}>Reset to 2 passengers</button>
                  </div>
                )}

                <div className="planner-vehicle-grid" role="radiogroup" aria-label="Choose a vehicle">
                  <label htmlFor="tpVehicleAuto" className={'planner-vehicle'+(!d.vehicle?' chosen':'')}>
                    <input id="tpVehicleAuto" type="radio" name="vehicle" checked={!d.vehicle} onChange={()=>update('vehicle','')}/>
                    <div className="planner-vehicle-img planner-recommend-art" aria-hidden="true">
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9"/>
                        <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>
                      </svg>
                      <span>Concierge match</span>
                    </div>
                    <div>
                      <b>Recommend a vehicle</b>
                      <p>Let 24/7 dispatch match your {d.passengers} {paxNum===1?'passenger':'passengers'} and {d.bags} {Number(d.bags)===1?'bag':'bags'}.</p>
                    </div>
                  </label>

                  {eligible.map(v=>{
                    const vEst=hourly?hourlyEstimate(v,d.hours):null;
                    return (
                      <label key={v.id} htmlFor={'tpVehicle-'+v.id} className={'planner-vehicle'+(d.vehicle===v.id?' chosen':'')}>
                        <input id={'tpVehicle-'+v.id} type="radio" name="vehicle" checked={d.vehicle===v.id} onChange={()=>update('vehicle',v.id)}/>
                        <div className="planner-vehicle-img">
                          <img src={v.photo} alt={v.name} width="1344" height="756" loading="lazy"/>
                        </div>
                        <div>
                          <b>{v.name}</b>
                          <p>{seatText(v)} · {money(v.hourly_usd)}/hr</p>
                          {v.minimum_hours&&<small>{v.minimum_hours}h listed minimum</small>}
                          {vEst&&(
                            <span className="planner-est-tag">
                              Est. {money(vEst.total)} ({vEst.billed}h)
                            </span>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </>
            )}

            {step===2&&(
              <>
                <div className="planner-fields">
                  <div className="planner-field">
                    <label htmlFor="tpName">Your name *</label>
                    <input
                      id="tpName"
                      name="name"
                      required
                      autoComplete="name"
                      value={d.name}
                      aria-invalid={!!fieldErrors.tpName}
                      aria-describedby={fieldErrors.tpName?'tpName-err':undefined}
                      onChange={e=>update('name',e.target.value,'tpName')}
                      onBlur={()=>handleBlur('tpName')}
                    />
                    {fieldErrors.tpName&&<p className="field-error" id="tpName-err">{fieldErrors.tpName}</p>}
                  </div>

                  <div className="planner-field">
                    <label htmlFor="tpPreferred">Preferred contact</label>
                    <select id="tpPreferred" name="preferred" value={d.preferred} onChange={e=>update('preferred',e.target.value)}>
                      <option>Email</option>
                      <option>Phone</option>
                    </select>
                  </div>

                  <div className="planner-field">
                    <label htmlFor="tpEmail">Email{d.preferred==='Email'?' *':' (optional)'}</label>
                    <input
                      id="tpEmail"
                      name="email"
                      required={d.preferred==='Email'}
                      type="email"
                      autoComplete="email"
                      value={d.email}
                      aria-invalid={!!fieldErrors.tpEmail}
                      aria-describedby={fieldErrors.tpEmail?'tpEmail-err':undefined}
                      onChange={e=>update('email',e.target.value,'tpEmail')}
                      onBlur={()=>handleBlur('tpEmail')}
                    />
                    {fieldErrors.tpEmail&&<p className="field-error" id="tpEmail-err">{fieldErrors.tpEmail}</p>}
                  </div>

                  <div className="planner-field">
                    <label htmlFor="tpPhone">Phone{d.preferred==='Phone'?' *':' (optional)'}</label>
                    <input
                      id="tpPhone"
                      name="phone"
                      required={d.preferred==='Phone'}
                      type="tel"
                      autoComplete="tel"
                      value={d.phone}
                      aria-invalid={!!fieldErrors.tpPhone}
                      aria-describedby={fieldErrors.tpPhone?'tpPhone-err':undefined}
                      onChange={e=>update('phone',e.target.value,'tpPhone')}
                      onBlur={()=>handleBlur('tpPhone')}
                    />
                    {fieldErrors.tpPhone&&<p className="field-error" id="tpPhone-err">{fieldErrors.tpPhone}</p>}
                  </div>

                  <div className="planner-field full-field">
                    <label htmlFor="tpNotes">Additional instructions (optional)</label>
                    <textarea id="tpNotes" name="notes" rows="4" value={d.notes} onChange={e=>update('notes',e.target.value)} placeholder="Stops, luggage, gate code or accessibility needs"/>
                  </div>
                </div>

                <label htmlFor="tpAck" className="consent-note">
                  <input
                    id="tpAck"
                    name="ack"
                    type="checkbox"
                    required
                    checked={d.ack}
                    aria-invalid={!!fieldErrors.tpAck}
                    aria-describedby={fieldErrors.tpAck?'tpAck-err':undefined}
                    onChange={e=>update('ack',e.target.checked,'tpAck')}
                  />
                  I understand this is a quote request, not a confirmed reservation. No details are sent until I choose to open and send a draft myself.
                </label>
                {fieldErrors.tpAck&&<p className="field-error" id="tpAck-err">{fieldErrors.tpAck}</p>}
              </>
            )}

            <div className="planner-actions">
              {step>0&&<button type="button" className="button outline" onClick={()=>goToStep(step-1)}>Back</button>}
              <button type="submit" className="button primary">{step===2?'Review request':'Continue'}</button>
              <span>No booking is submitted here.</span>
            </div>
          </form>
        ):(
          <div className="planner-review">
            <div className="review-grid">
              <div>
                <h3>Trip details</h3>
                <dl>
                  <div><dt>Ride type</dt><dd>{typeName}</dd></div>
                  <div><dt>Pickup</dt><dd>{d.pickup}</dd></div>
                  {d.dropoff&&<div><dt>Drop-off</dt><dd>{d.dropoff}</dd></div>}
                  <div><dt>Date &amp; time</dt><dd>{d.date} · {d.time} ET</dd></div>
                  {hourly&&<div><dt>Requested duration</dt><dd>{d.hours} {Number(d.hours)===1?'hour':'hours'}</dd></div>}
                  <div><dt>Travelers / bags</dt><dd>{d.passengers} / {d.bags}</dd></div>
                  {d.flight.trim()&&<div><dt>Flight / FBO</dt><dd>{d.flight}</dd></div>}
                  {(d.childSeat||d.starlight)&&(
                    <div>
                      <dt>Requests</dt>
                      <dd>{[d.childSeat?'Child seat':'',d.starlight?'Starlight Escalade':''].filter(Boolean).join(' · ')}</dd>
                    </div>
                  )}
                  <div><dt>Contact</dt><dd>{d.name} · {d.preferred==='Email'?d.email:d.phone}</dd></div>
                  {d.notes.trim()&&<div><dt>Notes</dt><dd>{d.notes}</dd></div>}
                </dl>
              </div>
              <div className="review-vehicle">
                {selected&&<img src={selected.photo} alt={selected.name} width="1344" height="756" loading="lazy" decoding="async"/>}
                <h3>{selected?.name||'Request a recommendation'}</h3>
                {est&&<><strong>{money(est.total)}</strong><p>{est.billed} billed hours · base estimate only</p></>}
                <p>Vehicle and final price require confirmation from dispatch.</p>
              </div>
            </div>

            <details className="request-preview">
              <summary>Review the exact dispatch draft</summary>
              <pre>{summary}</pre>
            </details>

            <div className="planner-actions">
              <button type="button" className="button outline" onClick={()=>goToStep(0)}>Edit trip</button>
              <button type="button" className="button outline" onClick={()=>goToStep(2)}>Edit contact</button>
              <a
                className="button primary"
                href={draft}
                onClick={()=>setActionBanner('Email draft opened — review and send it in your mail app, or call (646) 839-9790 for immediate confirmation.')}
              >
                Open email draft
              </a>
              <a
                className="button outline"
                href={waDraft}
                target="_blank"
                rel="noopener noreferrer"
                onClick={()=>setActionBanner('WhatsApp draft opened — send the message in WhatsApp so dispatch can confirm.')}
              >
                Send via WhatsApp
              </a>
              <a className="button outline" href={bookingURL}>Official online booking</a>
              <button
                type="button"
                className="text-link"
                onClick={async()=>{
                  try{
                    await navigator.clipboard.writeText(summary);
                    setCopied(true);
                    setActionBanner('Trip details copied to clipboard.');
                    setError('');
                  }catch{
                    setCopied(false);
                    setError('Copy unavailable; select the text in the draft preview.');
                  }
                }}
              >
                {copied?'Copied ✓':'Copy trip details'}
              </button>
            </div>

            {actionBanner&&<p className="planner-status-banner" role="status" aria-live="polite">{actionBanner}</p>}
            {error&&<p className="form-error" role="alert">{error}</p>}
            <p className="source-note">Opening a draft does not send anything automatically. The ride is not booked until confirmed by All Comfort dispatch or live online booking.</p>
          </div>
        )}
      </div>
    </div>
  );
}
