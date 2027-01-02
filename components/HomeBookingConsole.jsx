'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import {vehicles,getVehicle,hourlyEstimate,money,seatText,bookingURL,dispatchEmail,whatsappURL} from '../lib/vehicles.js';

const airportPresets=[
  ['JFK','JFK International Airport'],
  ['LGA','LaGuardia Airport'],
  ['EWR','Newark Liberty International Airport'],
  ['TEB','Teterboro Airport']
];

const segmentOptions=[
  ['','All fleet'],
  ['SUV','SUVs'],
  ['Sedan','Luxury sedans'],
  ['Stretch','Stretch limos'],
  ['Group','Group & vans']
];

function nyNowParts(){
  const now=new Intl.DateTimeFormat('sv-SE',{
    timeZone:'America/New_York',
    year:'numeric',
    month:'2-digit',
    day:'2-digit',
    hour:'2-digit',
    minute:'2-digit',
    hourCycle:'h23'
  }).format(new Date()).replace(' ','T');
  return {
    nowStr:now,
    minDate:now.slice(0,10)
  };
}

export default function HomeBookingConsole(){
  const [activeTab,setActiveTab]=useState('quote');
  const [hourly,setHourly]=useState(false);
  const [pickup,setPickup]=useState('');
  const [dropoff,setDropoff]=useState('');
  const [duration,setDuration]=useState('3');
  const [date,setDate]=useState('');
  const [time,setTime]=useState('');
  const [minDate,setMinDate]=useState('');
  const [passengers,setPassengers]=useState('2');
  const [vehicleId,setVehicleId]=useState('');
  const [error,setError]=useState('');
  const [errorField,setErrorField]=useState('');
  const [copied,setCopied]=useState(false);
  const [modalOpen,setModalOpen]=useState(false);

  // Browse fleet quick-finder state
  const [fleetType,setFleetType]=useState('');
  const [fleetSeats,setFleetSeats]=useState('0');
  const [fleetMaxRate,setFleetMaxRate]=useState('450');

  const pickupRef=useRef(null);
  const dropoffRef=useRef(null);
  const dateRef=useRef(null);
  const timeRef=useRef(null);
  const submitBtnRef=useRef(null);
  const dialogRef=useRef(null);
  const tabQuoteRef=useRef(null);
  const tabFleetRef=useRef(null);

  useEffect(()=>{
    setMinDate(nyNowParts().minDate);
  },[]);

  useEffect(()=>{
    const dlg=dialogRef.current;
    if(!dlg)return;
    if(modalOpen&&!dlg.open){
      dlg.showModal();
    }else if(!modalOpen&&dlg.open){
      dlg.close();
    }
  },[modalOpen]);

  const paxNum=Number(passengers)||1;
  const eligibleVehicles=useMemo(
    ()=>vehicles.filter(v=>v.max_seats===null||v.max_seats>=paxNum),
    [paxNum]
  );

  useEffect(()=>{
    if(vehicleId&&!eligibleVehicles.some(v=>v.id===vehicleId)){
      setVehicleId('');
    }
  },[eligibleVehicles,vehicleId]);

  const selectedVehicle=getVehicle(vehicleId);
  const liveHourlyEst=hourly&&selectedVehicle?hourlyEstimate(selectedVehicle,duration):null;

  const fleetMatchesCount=useMemo(()=>{
    const seatsNum=Number(fleetSeats)||0;
    const rateNum=Number(fleetMaxRate)||450;
    return vehicles.filter(c=>
      (!fleetType||c.group===fleetType)&&
      c.hourly_usd<=rateNum&&
      (!seatsNum||(c.max_seats!==null&&c.max_seats>=seatsNum))
    ).length;
  },[fleetType,fleetSeats,fleetMaxRate]);

  const handleAirportPreset=fullName=>{
    setError('');
    setErrorField('');
    if(!pickup.trim()||(hourly||dropoff.trim())){
      setPickup(fullName);
      pickupRef.current?.focus();
    }else{
      setDropoff(fullName);
      dropoffRef.current?.focus();
    }
  };

  const handleSwapLocations=()=>{
    const prevPickup=pickup;
    setPickup(dropoff);
    setDropoff(prevPickup);
    setError('');
    setErrorField('');
  };

  const onTabKeyDown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      const next=activeTab==='quote'?'fleet':'quote';
      setActiveTab(next);
      (next==='quote'?tabQuoteRef:tabFleetRef).current?.focus();
    }
  };

  const handleQuoteSubmit=e=>{
    e.preventDefault();
    const cleanPickup=pickup.trim();
    const cleanDropoff=dropoff.trim();
    if(!cleanPickup){
      setError('Enter a pickup address, hotel, or airport.');
      setErrorField('pickup');
      pickupRef.current?.focus();
      return;
    }
    if(!hourly&&!cleanDropoff){
      setError('Enter a drop-off destination or switch to Hourly.');
      setErrorField('dropoff');
      dropoffRef.current?.focus();
      return;
    }
    if(!date){
      setError('Choose a pickup date.');
      setErrorField('date');
      dateRef.current?.focus();
      return;
    }
    if(!time){
      setError('Choose a pickup time in New York (ET).');
      setErrorField('time');
      timeRef.current?.focus();
      return;
    }
    const {nowStr}=nyNowParts();
    if(date+'T'+time<=nowStr){
      const sameDay=date===nowStr.slice(0,10);
      setError(sameDay?'Choose a future pickup time in New York (ET).':'Choose a future pickup date.');
      setErrorField(sameDay?'time':'date');
      (sameDay?timeRef:dateRef).current?.focus();
      return;
    }
    setError('');
    setErrorField('');
    setCopied(false);
    setModalOpen(true);
  };

  const handleFleetSubmit=e=>{
    e.preventDefault();
    const p=new URLSearchParams();
    if(fleetType)p.set('type',fleetType);
    if(Number(fleetSeats)>0)p.set('seats',fleetSeats);
    if(Number(fleetMaxRate)<450)p.set('max',fleetMaxRate);
    window.location.assign('/cars/'+(p.size?'?'+p.toString():''));
  };

  const closeModal=()=>{
    setModalOpen(false);
    submitBtnRef.current?.focus();
  };

  const summaryLines=[
    hourly?'Hourly chauffeur':'One-way transfer',
    'Pick-up: '+pickup.trim(),
    hourly?'Requested duration: '+duration+' '+(Number(duration)===1?'hour':'hours'):'Drop-off: '+dropoff.trim(),
    'Date & time: '+date+' at '+time+' ET',
    'Passengers: '+passengers,
    'Vehicle: '+(selectedVehicle?selectedVehicle.name:'Let dispatch recommend'),
    ...(liveHourlyEst?['Published base estimate: '+money(liveHourlyEst.total)+' ('+liveHourlyEst.billed+' billed hrs, excludes fees)']:[])
  ];
  const summaryText=summaryLines.join('\n');
  const mailHref='mailto:'+dispatchEmail+'?subject='+encodeURIComponent('All Comfort ride quote request')+'&body='+encodeURIComponent('Hello All Comfort dispatch,\n\nPlease quote this trip:\n\n'+summaryText);
  const waHref=whatsappURL+'?text='+encodeURIComponent('Hello All Comfort dispatch,\n\nPlease quote this trip:\n\n'+summaryText);

  const plannerParams=new URLSearchParams();
  plannerParams.set('type',hourly?'hourly':'point-to-point');
  if(pickup.trim())plannerParams.set('pickup',pickup.trim());
  if(!hourly&&dropoff.trim())plannerParams.set('dropoff',dropoff.trim());
  if(date)plannerParams.set('date',date);
  if(time)plannerParams.set('time',time);
  if(hourly)plannerParams.set('hours',liveHourlyEst?String(liveHourlyEst.billed):duration);
  plannerParams.set('passengers',passengers);
  if(selectedVehicle)plannerParams.set('vehicle',selectedVehicle.id);
  const plannerHref='/trip-planner/?'+plannerParams.toString();

  return (
    <section className="quick-finder grain-surface dot-matrix" id="quickFinder" data-surface="dark">
      <div className="finder-inner" data-reveal="">
        <div className="finder-head">
          <div>
            <p className="eyebrow">Plan &amp; reserve</p>
            <h2>Where are we <em>going</em>?</h2>
          </div>
          <div className="console-tabs" role="tablist" aria-label="Booking and fleet search" onKeyDown={onTabKeyDown}>
            <button
              ref={tabQuoteRef}
              type="button"
              role="tab"
              id="tabQuote"
              className={'console-tab'+(activeTab==='quote'?' is-active':'')}
              aria-selected={activeTab==='quote'}
              aria-controls="panelQuote"
              onClick={()=>setActiveTab('quote')}
            >
              Request a quote
            </button>
            <button
              ref={tabFleetRef}
              type="button"
              role="tab"
              id="tabFleet"
              className={'console-tab'+(activeTab==='fleet'?' is-active':'')}
              aria-selected={activeTab==='fleet'}
              aria-controls="panelFleet"
              onClick={()=>setActiveTab('fleet')}
            >
              Browse fleet
            </button>
          </div>
        </div>

        <div className="finder-card beam-card">
          <div id="panelQuote" role="tabpanel" aria-labelledby="tabQuote" className="console-panel" hidden={activeTab!=='quote'}>
            <form id="ride" onSubmit={handleQuoteSubmit} noValidate>
              <div className="booking-controls-row">
                <div className="tabs" role="group" aria-label="Ride mode">
                  <button type="button" aria-pressed={!hourly} onClick={()=>{setHourly(false);setError('');setErrorField('')}}>One way</button>
                  <button type="button" aria-pressed={hourly} onClick={()=>{setHourly(true);setError('');setErrorField('')}}>Hourly</button>
                </div>
                <div className="airport-presets" aria-label="Quick airport presets">
                  <span>Quick airport</span>
                  {airportPresets.map(([code,full])=>(
                    <button key={code} type="button" onClick={()=>handleAirportPreset(full)} title={'Fill '+full}>{code}</button>
                  ))}
                  {!hourly&&(
                    <button type="button" className="airport-swap-btn" onClick={handleSwapLocations} aria-label="Swap pickup and drop-off">
                      ⇄ Swap
                    </button>
                  )}
                </div>
              </div>

              <div className="fields">
                <label htmlFor="pickup" className={errorField==='pickup'?'fields-error':undefined}>
                  Pick-up
                  <input
                    ref={pickupRef}
                    id="pickup"
                    name="pickup"
                    required
                    placeholder="Address, hotel or airport"
                    list="airports"
                    value={pickup}
                    aria-invalid={errorField==='pickup'}
                    onChange={e=>{setPickup(e.target.value);if(errorField==='pickup'){setError('');setErrorField('')}}}
                  />
                </label>

                {hourly?(
                  <label id="end" htmlFor="duration">
                    Duration
                    <select id="duration" name="duration" value={duration} onChange={e=>setDuration(e.target.value)}>
                      {Array.from({length:12},(_,i)=>(
                        <option key={i+1} value={String(i+1)}>{i+1} {i===0?'hour':'hours'}</option>
                      ))}
                    </select>
                  </label>
                ):(
                  <label id="end" htmlFor="dropoff" className={errorField==='dropoff'?'fields-error':undefined}>
                    Drop-off
                    <input
                      ref={dropoffRef}
                      id="dropoff"
                      name="dropoff"
                      required
                      placeholder="Address, hotel or airport"
                      list="airports"
                      value={dropoff}
                      aria-invalid={errorField==='dropoff'}
                      onChange={e=>{setDropoff(e.target.value);if(errorField==='dropoff'){setError('');setErrorField('')}}}
                    />
                  </label>
                )}

                <label htmlFor="day" className={errorField==='date'?'fields-error':undefined}>
                  Pickup date
                  <input
                    ref={dateRef}
                    id="day"
                    name="day"
                    type="date"
                    required
                    min={minDate}
                    value={date}
                    aria-invalid={errorField==='date'}
                    onChange={e=>{setDate(e.target.value);if(errorField==='date'){setError('');setErrorField('')}}}
                  />
                </label>

                <label htmlFor="hour" className={errorField==='time'?'fields-error':undefined}>
                  Time (New York)
                  <input
                    ref={timeRef}
                    id="hour"
                    name="hour"
                    type="time"
                    required
                    value={time}
                    aria-invalid={errorField==='time'}
                    onChange={e=>{setTime(e.target.value);if(errorField==='time'){setError('');setErrorField('')}}}
                  />
                </label>
              </div>

              <div className="fields-secondary">
                <label htmlFor="quotePassengers">
                  Passengers
                  <select id="quotePassengers" name="passengers" value={passengers} onChange={e=>setPassengers(e.target.value)}>
                    {Array.from({length:30},(_,i)=>(
                      <option key={i+1} value={String(i+1)}>{i+1} {i===0?'passenger':'passengers'}</option>
                    ))}
                  </select>
                </label>

                <label htmlFor="quoteVehicle">
                  Preferred vehicle
                  <select id="quoteVehicle" name="vehicle" value={vehicleId} onChange={e=>setVehicleId(e.target.value)}>
                    <option value="">Let dispatch recommend ({eligibleVehicles.length} fit)</option>
                    {eligibleVehicles.map(v=>(
                      <option key={v.id} value={v.id}>{v.name} · {money(v.hourly_usd)}/hr</option>
                    ))}
                  </select>
                </label>

                <button ref={submitBtnRef} className="button primary" type="submit">
                  Review quote <span className="btn-arrow" aria-hidden="true">→</span>
                </button>
              </div>

              {error&&(
                <p className="quote-inline-error" role="alert">{error}</p>
              )}

              {liveHourlyEst&&(
                <div className="quote-live-estimate" aria-live="polite">
                  <div>
                    <strong>{money(liveHourlyEst.total)}</strong> base estimate · {selectedVehicle.name}
                    {liveHourlyEst.billed>liveHourlyEst.requested&&(
                      <small> ({selectedVehicle.minimum_hours}h published minimum applied)</small>
                    )}
                  </div>
                  <small>{liveHourlyEst.billed} hrs × {money(liveHourlyEst.rate)}/hr · excludes taxes, tolls &amp; gratuity</small>
                </div>
              )}

              <p className="form-note">
                Preview your quote and continue to the 4-step Trip Planner, email, or WhatsApp. Need instant live rates?{' '}
                <a className="text-link" href={bookingURL}>Book online</a>.
              </p>
            </form>

            <datalist id="airports">
              <option>JFK International Airport</option>
              <option>LaGuardia Airport</option>
              <option>Newark Liberty International Airport</option>
              <option>Teterboro Airport</option>
              <option>Westchester County Airport (HPN)</option>
            </datalist>
          </div>

          <div id="panelFleet" role="tabpanel" aria-labelledby="tabFleet" className="console-panel" hidden={activeTab!=='fleet'}>
            <div className="finder-segments" role="group" aria-label="Quick category filter">
              {segmentOptions.map(([seg,label])=>(
                <button
                  key={seg||'all'}
                  type="button"
                  className={'finder-seg'+(fleetType===seg?' active':'')}
                  aria-pressed={fleetType===seg}
                  onClick={()=>setFleetType(seg)}
                >
                  {label}
                </button>
              ))}
            </div>

            <form id="finderForm" onSubmit={handleFleetSubmit}>
              <label htmlFor="quickType">
                Vehicle type
                <select id="quickType" name="type" value={fleetType} onChange={e=>setFleetType(e.target.value)}>
                  <option value="">Any type</option>
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Luxury sedan</option>
                  <option value="Stretch">Stretch limo</option>
                  <option value="Group">Group &amp; specialty</option>
                </select>
              </label>
              <label htmlFor="quickSeats">
                Passengers
                <select id="quickSeats" name="seats" value={fleetSeats} onChange={e=>setFleetSeats(e.target.value)}>
                  <option value="0">Any group size</option>
                  <option value="3">3+ passengers</option>
                  <option value="6">6+ passengers</option>
                  <option value="8">8+ passengers</option>
                  <option value="12">12+ passengers</option>
                  <option value="20">20+ passengers</option>
                </select>
              </label>
              <label htmlFor="quickRate">
                Hourly budget
                <select id="quickRate" name="rate" value={fleetMaxRate} onChange={e=>setFleetMaxRate(e.target.value)}>
                  <option value="450">Any budget</option>
                  <option value="100">Up to $100 / hr</option>
                  <option value="150">Up to $150 / hr</option>
                  <option value="250">Up to $250 / hr</option>
                  <option value="350">Up to $350 / hr</option>
                </select>
              </label>
              <button className="button primary" type="submit" id="quickCount">
                Show {fleetMatchesCount} {fleetMatchesCount===1?'vehicle':'vehicles'}
              </button>
            </form>

            <div className="finder-chips" aria-label="Popular fleet shortcuts">
              <span>Quick filters</span>
              <a href="/cars/?max=100">Under $100 / hr</a>
              <a href="/cars/?type=SUV">Executive SUVs</a>
              <a href="/cars/?seats=6">6+ passengers</a>
              <a href="/cars/?type=Stretch">Stretch limos</a>
              <a href="/cars/?seats=12">12+ group travel</a>
              <a href="/cars/?type=Sedan">Rolls-Royce &amp; S-Class</a>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="quoteDialogTitle"
        onClose={closeModal}
        onClick={e=>{if(e.target===dialogRef.current)closeModal()}}
      >
        <button type="button" className="dialog-close" aria-label="Close trip summary" onClick={closeModal}>×</button>
        <p className="eyebrow">Trip summary</p>
        <h3 id="quoteDialogTitle">Review your ride</h3>

        <dl className="dialog-dl">
          <div><dt>Ride type</dt><dd>{hourly?'Hourly chauffeur':'One-way transfer'}</dd></div>
          <div><dt>Pick-up</dt><dd>{pickup.trim()}</dd></div>
          <div><dt>{hourly?'Duration':'Drop-off'}</dt><dd>{hourly?duration+' '+(Number(duration)===1?'hour':'hours'):dropoff.trim()}</dd></div>
          <div><dt>Date &amp; time</dt><dd>{date} · {time} ET</dd></div>
          <div><dt>Passengers</dt><dd>{passengers}</dd></div>
          <div><dt>Vehicle</dt><dd>{selectedVehicle?selectedVehicle.name:'Recommend best fit'}</dd></div>
          {liveHourlyEst&&(
            <div><dt>Base estimate</dt><dd>{money(liveHourlyEst.total)} ({liveHourlyEst.billed}h)</dd></div>
          )}
        </dl>

        <p>Carry these details into the 4-step Trip Planner to add luggage, flight number, or car seats, or send directly to 24/7 dispatch.</p>

        <div className="dialog-actions-stack">
          <a className="button primary" href={plannerHref}>
            Customize in Trip Planner <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
          <div className="dialog-actions-row">
            <a className="button outline" href={mailHref}>Open email draft</a>
            <a className="button outline" href={waHref} target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
          </div>
        </div>

        <div className="dialog-footer-links">
          <button
            type="button"
            className="dialog-copy-btn"
            onClick={async()=>{
              try{
                await navigator.clipboard.writeText(summaryText);
                setCopied(true);
              }catch{
                setCopied(false);
              }
            }}
          >
            {copied?'Trip details copied ✓':'Copy trip details'}
          </button>
          <a className="text-link" href={bookingURL}>Book live online</a>
        </div>
      </dialog>
    </section>
  );
}
