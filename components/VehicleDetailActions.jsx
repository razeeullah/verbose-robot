'use client';
import {useEffect,useState} from 'react';
import {bookingURL,readFavorites,writeFavorites} from '../lib/vehicles.js';
export default function VehicleDetailActions({vehicle}){
  const [saved,setSaved]=useState(false);
  const [status,setStatus]=useState('');
  useEffect(()=>{
    const r=()=>setSaved(readFavorites().includes(String(vehicle.index)));
    r();
    window.addEventListener('acl:favorites',r);
    return()=>window.removeEventListener('acl:favorites',r);
  },[vehicle.index]);
  const toggle=()=>{
    const ids=readFavorites(),k=String(vehicle.index),adding=!ids.includes(k);
    writeFavorites(adding?[...ids,k]:ids.filter(x=>x!==k));
    setStatus(adding?vehicle.name+' saved to shortlist.':vehicle.name+' removed from shortlist.');
  };
  return (
    <div className="detail-actions">
      <a className="button primary" href={'/trip-planner/?vehicle='+vehicle.id}>Plan a ride in this vehicle</a>
      <a className="button ink" href={bookingURL}>Book online now</a>
      <a className="button outline" href={'/ride-estimator/?vehicle='+vehicle.id}>Estimate hourly cost</a>
      <button type="button" className="button outline" aria-pressed={saved} onClick={toggle}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill={saved?'currentColor':'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20.5s-7.5-4.7-9.5-9.5a5.5 5.5 0 0 1 9.5-4.2 5.5 5.5 0 0 1 9.5 4.2c-2 4.8-9.5 9.5-9.5 9.5z"/>
        </svg>
        <span>{saved?'Saved':'Save vehicle'}</span>
      </button>
      <a className="text-link" href={'/compare/?vehicles='+vehicle.id}>Compare with another vehicle</a>
      <span className="sr-only" role="status" aria-live="polite">{status}</span>
    </div>
  );
}
