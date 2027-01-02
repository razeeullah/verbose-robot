'use client';
import {useEffect,useState} from 'react';
import {vehicles,getVehicle,vehicleURL,money,seatText} from '../lib/vehicles.js';

export default function VehicleCompare(){
  const [ids,setIds]=useState([vehicles[0].id,vehicles[1].id,vehicles[8].id]);

  useEffect(()=>{
    const q=new URLSearchParams(window.location.search).get('vehicles');
    if(q){
      const entries=[...new Set(q.split(',').filter(x=>getVehicle(x)))].slice(0,3);
      if(entries.length)setIds(entries);
    }
  },[]);

  function update(i,value){
    let copy=[...ids];
    copy[i]=value;
    copy=[...new Set(copy.filter(Boolean))];
    setIds(copy);
    window.history.replaceState(null,'','/compare/?vehicles='+encodeURIComponent(copy.join(',')));
  }

  const selected=ids.map(getVehicle).filter(Boolean);
  const rows=[
    ['Vehicle type',v=>v.category],
    ['Published capacity',v=>seatText(v)],
    ['Base rate / hour',v=>money(v.hourly_usd)],
    ['Listed minimum',v=>v.minimum_hours?v.minimum_hours+'h':'Confirm for your trip'],
    ['Best suited to',v=>v.tagline],
    ['Confirmation','Actual availability by dispatch']
  ];

  return (
    <section>
      <div className="compare-choice">
        <div>
          <p className="eyebrow">Your shortlist</p>
          <h2>Select up to three vehicles</h2>
        </div>
        <div className="compare-selects">
          {[0,1,2].map(i=>(
            <label key={i} htmlFor={'compareVehicle'+i}>
              Vehicle {i+1}
              <select id={'compareVehicle'+i} name={'vehicle'+i} value={ids[i]||''} onChange={e=>update(i,e.target.value)}>
                <option value="">Choose a vehicle</option>
                {vehicles.map(v=>(
                  <option key={v.id} value={v.id} disabled={ids.includes(v.id)&&ids[i]!==v.id}>{v.name}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>

      {selected.length?(
        <>
          <div className="comparison-grid" style={{'--columns':selected.length}}>
            {selected.map(v=>(
              <article className="comparison-car" key={v.id}>
                <img src={v.photo} alt={v.name} width="1344" height="756" loading="lazy"/>
                <div>
                  <h2>{v.name}</h2>
                  <strong>{money(v.hourly_usd)}/hr</strong>
                  <a className="button outline" href={vehicleURL(v)}>View details</a>
                </div>
              </article>
            ))}
          </div>
          <p className="table-scroll-hint" aria-hidden="true">Swipe horizontally to compare all columns →</p>
          <div className="table-scroll">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Compare</th>
                  {selected.map(v=><th key={v.id}>{v.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map(([name,value])=>(
                  <tr key={name}>
                    <th>{name}</th>
                    {selected.map(v=><td key={v.id}>{typeof value==='function'?value(v):value}</td>)}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th>Next step</th>
                  {selected.map(v=>(
                    <td key={v.id}>
                      <a className="button primary" href={'/ride-estimator/?vehicle='+v.id}>Estimate</a>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </>
      ):(
        <div className="no-results">Select at least one vehicle to compare.</div>
      )}

      <p className="footnote">All rates are published base hourly rates. Taxes, tolls, gratuity and additional charges may apply.</p>
    </section>
  );
}
