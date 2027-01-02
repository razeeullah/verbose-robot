import FAQ from './FAQ.jsx';
import {vehicles,vehicleURL,seatText,money,bookingURL} from '../lib/vehicles.js';
import {services,internalPath,slugOf} from '../lib/seo.js';

const routeConfig={
  'pickup-from-private-jets':{
    code:'FBO · PRIVATE',
    badge:'Private aviation desk',
    headline:'Private jet pickups.',
    routeStops:[['AIRCRAFT','Tail Number'],['FBO RAMP','Chauffeur Standby'],['DESTINATION','NYC · NJ · CT']],
    heroPhoto:'/images/private-jet-tarmac.webp',
    heroAlt:'Private jet parked on an FBO tarmac at dusk with a black Escalade SUV waiting beside the airstair',
    checklist:[
      'Share tail number, flight number or estimated wheels-down time with dispatch.',
      'Specify the FBO name and whether ramp access or terminal lobby pickup is preferred.',
      'Confirm passenger count, oversized luggage, golf bags or ski gear ahead of arrival.'
    ],
    faqs:[
      ['What details should I share for a private jet pickup?','Provide the airport, FBO name, tail number or flight number, passenger count, luggage details and estimated arrival time so dispatch can coordinate the handoff.'],
      ['Which vehicles are best for private aviation transfers?','The Rolls-Royce Ghost Series II, Mercedes-Benz S-Class, Cadillac Escalade SUV and Mercedes Sprinter van with washroom are popular options. Confirm availability directly with dispatch.'],
      ['Is 24/7 dispatch available for schedule changes?','Yes. Our live dispatch team is available 24/7 at (646) 839-9790 to accommodate early arrivals or flight delays.']
    ]
  },
  'teterboro-airport-car-service':{
    code:'TEB · TETERBORO',
    badge:'Teterboro FBO transfers',
    headline:'Teterboro Airport (TEB).',
    routeStops:[['TEB','Teterboro FBO'],['HUDSON','Direct Crossing'],['MANHATTAN','NY Metro & LI']],
    heroPhoto:'/images/fleet-assets/photo-7.webp',
    heroAlt:'Mercedes-Benz S-Class executive sedan for Teterboro FBO service',
    checklist:[
      'Supply your exact Teterboro FBO name (Signature, Jet Aviation, Meridian, etc.) and tail number.',
      'Coordinate multi-stop Manhattan roadshows, hotel drop-offs or direct Long Island runs.',
      'Confirm your preferred sedan, SUV or 12-passenger Sprinter configuration before departure.'
    ],
    faqs:[
      ['How do I arrange a Teterboro FBO pickup?','Share your FBO name, tail number or arrival time, party size and destination using the trip planner or by calling dispatch at (646) 839-9790.'],
      ['Do you serve New Jersey, Westchester and Long Island from TEB?','Yes. Service extends across Manhattan, all NYC boroughs, Long Island, Westchester, New Jersey and Connecticut.'],
      ['Can I request hourly wait-and-return from Teterboro?','Yes. Hourly service is available for multi-meeting itineraries and return transfers back to TEB.']
    ]
  },
  'hamptons-airport-car-service':{
    code:'HTO · FOK',
    badge:'South Fork aviation',
    headline:'Hamptons airports.',
    routeStops:[['HTO · FOK','East Hampton / Gabreski'],['EAST END','Private Pickup'],['SOUTH FORK','Montauk to Southampton']],
    heroPhoto:'/images/fleet-assets/photo-0.webp',
    heroAlt:'Cadillac Escalade SUV for East Hampton and Gabreski airport transfers',
    checklist:[
      'Share whether your flight arrives at East Hampton (HTO) or Francis S. Gabreski (FOK).',
      'Include estate address, gate instructions and weekend luggage count for smooth handoff.',
      'Book early during peak summer weekends and holidays to secure preferred SUVs or Sprinters.'
    ],
    faqs:[
      ['Which Hamptons airports do you cover?','All Comfort covers East Hampton Airport (HTO) and Gabreski Airport (FOK) with direct transfers to South Fork destinations.'],
      ['Are larger SUVs or group vans available for weekend luggage?','Yes. Request a Cadillac Escalade, Chevrolet Suburban or Mercedes Sprinter van (up to 12 passengers) depending on group and bag count.'],
      ['How are Hamptons transfer rates confirmed?','Point-to-point and seasonal quotes are confirmed directly by dispatch or through the live online booking portal.']
    ]
  },
  'newark-airport-private-jet-car-service':{
    code:'EWR · FBO',
    badge:'Newark private aviation',
    headline:'Newark private aviation.',
    routeStops:[['EWR · FBO','Signature Aviation'],['TRACKING','Tail / Flight Sync'],['DESTINATION','NY · NJ · Beyond']],
    heroPhoto:'/images/fleet-assets/photo-8.webp',
    heroAlt:'Mercedes Sprinter executive van for Newark private aviation transfers',
    checklist:[
      'Provide Signature Aviation FBO confirmation, tail number or arrival flight details.',
      'Separate private-ramp coordination ensures a calm transition away from main terminal traffic.',
      'Ideal for executive teams, diplomatic arrivals, families and multi-vehicle convoys.'
    ],
    faqs:[
      ['Do you pick up at Signature Aviation FBO at Newark (EWR)?','Yes. Share the tail number or flight details with dispatch to coordinate pickup at the Signature Aviation FBO at EWR.'],
      ['Can a group travel together from Newark private aviation?','Yes. The fleet includes SUVs for up to 6 passengers, a Mercedes Sprinter van with washroom for up to 12, and larger group options.'],
      ['How far in advance should I reserve?','Advance booking is recommended, especially for peak hours, corporate roadshows or specific vehicles such as the Rolls-Royce Ghost.']
    ]
  }
};

const flagshipIndices=[6,7,0,8];

export default function PrivateAviationPage({service}){
  const slug=slugOf(service.url);
  const cfg=routeConfig[slug]||routeConfig['pickup-from-private-jets'];
  const related=services.filter(x=>x.category==='Private aviation'&&x.url!==service.url);

  return (
    <div className="aviation-page">
      <section className="aviation-hero grain-surface" data-surface="dark">
        <div className="aviation-runway" aria-hidden="true"/>
        <div className="aviation-hero-media">
          <img src={cfg.heroPhoto} width="1344" height="756" alt={cfg.heroAlt} fetchPriority="high" decoding="async"/>
          <svg className="aviation-hero-flight" viewBox="0 0 1200 420" fill="none" aria-hidden="true">
            <path className="aviation-hero-arc" d="M 120 340 Q 640 -20 1120 120"/>
            <path className="aviation-hero-arc-pulse" d="M 120 340 Q 640 -20 1120 120"/>
          </svg>
        </div>
        <div className="aviation-hero-copy">
          <span className="aviation-code">{cfg.code}</span>
          <p className="eyebrow">{cfg.badge} · All Comfort Limousine</p>
          <h1>{cfg.headline}</h1>
          <p className="lead">{service.description}</p>
          <div className="hero-actions">
            <a className="button primary" href="/trip-planner/?type=airport">
              Prepare FBO request <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a className="button glass" href="tel:+16468399790">Call (646) 839-9790</a>
          </div>
          <div className="aviation-hero-specs" aria-label="Private aviation service highlights">
            <span>Tail-number sync</span>
            <span>24/7 FBO standby</span>
            <span>Direct tarmac handoff</span>
          </div>
        </div>
      </section>

      <div className="aviation-arc-panel grain-surface" data-surface="dark" aria-hidden="true">
        <div className="aviation-stop"><b>{cfg.routeStops[0][0]}</b><span>{cfg.routeStops[0][1]}</span></div>
        <svg className="aviation-arc-svg" viewBox="0 0 360 56" fill="none">
          <path id="aviArc1" className="aviation-arc-base" d="M 10 46 Q 180 -18 350 46"/>
          <path className="aviation-arc-pulse" d="M 10 46 Q 180 -18 350 46"/>
          <circle cx="10" cy="46" r="3.5" fill="#ffffff"/>
          <circle cx="350" cy="46" r="3.5" fill="#e5e7eb"/>
          <g className="aviation-jet-dot">
            <path d="M 9 0 L 3 -1.6 L -3 -7 L -5 -7 L -2 -1.6 L -6.5 -1.6 L -8.5 -4.2 L -10 -4.2 L -8.5 0 L -10 4.2 L -8.5 4.2 L -6.5 1.6 L -2 1.6 L -5 7 L -3 7 L 3 1.6 Z" fill="#fcfaf6"/>
            <animateMotion dur="4.2s" repeatCount="indefinite" rotate="auto">
              <mpath href="#aviArc1"/>
            </animateMotion>
          </g>
        </svg>
        <div className="aviation-stop aviation-stop--center"><b>{cfg.routeStops[1][0]}</b><span>{cfg.routeStops[1][1]}</span></div>
        <svg className="aviation-arc-svg" viewBox="0 0 360 56" fill="none">
          <path id="aviArc2" className="aviation-arc-base" d="M 10 46 Q 180 -18 350 46"/>
          <path className="aviation-arc-pulse aviation-arc-pulse--delay" d="M 10 46 Q 180 -18 350 46"/>
          <circle cx="10" cy="46" r="3.5" fill="#ffffff"/>
          <circle cx="350" cy="46" r="3.5" fill="#e5e7eb"/>
          <g className="aviation-jet-dot">
            <path d="M 9 0 L 3 -1.6 L -3 -7 L -5 -7 L -2 -1.6 L -6.5 -1.6 L -8.5 -4.2 L -10 -4.2 L -8.5 0 L -10 4.2 L -8.5 4.2 L -6.5 1.6 L -2 1.6 L -5 7 L -3 7 L 3 1.6 Z" fill="#e5e7eb"/>
            <animateMotion dur="4.2s" begin="2.1s" repeatCount="indefinite" rotate="auto">
              <mpath href="#aviArc2"/>
            </animateMotion>
          </g>
        </svg>
        <div className="aviation-stop aviation-stop--right"><b>{cfg.routeStops[2][0]}</b><span>{cfg.routeStops[2][1]}</span></div>
      </div>

      <section className="inner-section">
        <p className="eyebrow">Tarmac coordination</p>
        <h2>Three steps from wheels-down to departure.</h2>
        <div className="aviation-steps">
          <article className="inner-block beam-card">
            <span className="aviation-step-num">01</span>
            <h3>Share FBO &amp; tail number</h3>
            <p>Send your aircraft tail number, FBO name, passenger count and arrival window so dispatch assigns the right vehicle.</p>
          </article>
          <article className="inner-block beam-card">
            <span className="aviation-step-num">02</span>
            <h3>24/7 dispatch monitoring</h3>
            <p>Our live dispatch team tracks schedule updates and adjusts pickup staging for early landings or weather holds.</p>
          </article>
          <article className="inner-block beam-card">
            <span className="aviation-step-num">03</span>
            <h3>Private ramp handoff</h3>
            <p>Meet your chauffeur discreetly at the FBO lobby or coordinated pickup point with luggage assistance included.</p>
          </article>
        </div>
      </section>

      <div className="inner-grid aviation-details-grid">
        <section className="inner-block">
          <h2>Before we dispatch your vehicle</h2>
          <ul>{cfg.checklist.map(item=><li key={item}>{item}</li>)}</ul>
        </section>
        <aside className="inner-block aviation-desk-card grain-surface" data-surface="dark">
          <p className="eyebrow">Direct desk</p>
          <h2>24/7 aviation dispatch</h2>
          <p>Exact routing, vehicle confirmation and FBO staging instructions are handled directly with our team.</p>
          <div className="aviation-desk-actions">
            <a className="button primary" href={bookingURL}>Check live rates <span className="btn-arrow" aria-hidden="true">→</span></a>
            <a className="button glass" href="tel:+16468399790">(646) 839-9790</a>
          </div>
        </aside>
      </div>

      <section className="inner-section">
        <p className="eyebrow">Private class fleet</p>
        <h2>Preferred vehicles for private aviation.</h2>
        <div className="core-fleet">
          {flagshipIndices.map(i=>{
            const v=vehicles[i];
            return (
              <article className="core-car beam-card" key={v.id}>
                <a href={vehicleURL(v)} className="core-car-image">
                  <img src={v.photo} width="1344" height="756" alt={v.name} loading="lazy" decoding="async"/>
                </a>
                <div className="core-car-body">
                  <h3>{v.name}</h3>
                  <p>{seatText(v)}{v.minimum_hours?' · '+v.minimum_hours+'h minimum':''}</p>
                  <b>{money(v.hourly_usd)}<small style={{fontSize:12,fontWeight:500}}> / hour</small></b>
                  <a href={vehicleURL(v)}>View vehicle details</a>
                </div>
              </article>
            );
          })}
        </div>
        <p className="source-note">Published hourly rates for the New York fleet; taxes, tolls, gratuity and route charges may apply. Vehicle availability confirmed at booking.</p>
      </section>

      <section className="inner-section">
        <p className="eyebrow">Private aviation network</p>
        <h2>Other FBO &amp; jet transfer routes.</h2>
        <div className="inner-links">
          {related.map(x=>(
            <a className="inner-link beam-card" href={internalPath(x.url)} key={x.url}>
              <b>{x.name}</b>
              <p>{x.description}</p>
            </a>
          ))}
        </div>
      </section>

      <FAQ items={cfg.faqs}/>
    </div>
  );
}
