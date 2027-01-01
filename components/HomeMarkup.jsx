import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import FAQ from './FAQ.jsx';

export default function HomeMarkup(){
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <SiteHeader/>

      <main id="main">
        {/* ============================================================
            HERO: NORTHLANE LIGHT SHOWROOM
           ============================================================ */}
        <section
          className="hero north motion-hero north-light-hero"
          id="home"
          data-surface="light"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured chauffeur vehicles"
        >
          <div className="north-hero-bg" aria-hidden="true"/>

          <div className="hero-index north-index">
            <div className="odometer-row">
              <span className="odometer-window" aria-live="polite" aria-atomic="true">
                <span id="slideNum">01</span>
              </span>
              <span className="faint"> / 05</span>
            </div>
            <div className="indicators" aria-label="Choose featured vehicle">
              <button type="button" className="indicator active" data-slide="0" aria-pressed="true" aria-label="Rolls-Royce Ghost"><span/></button>
              <button type="button" className="indicator" data-slide="1" aria-pressed="false" aria-label="Mercedes-Benz S-Class"><span/></button>
              <button type="button" className="indicator" data-slide="2" aria-pressed="false" aria-label="Cadillac Escalade"><span/></button>
              <button type="button" className="indicator" data-slide="3" aria-pressed="false" aria-label="Black stretch limousine"><span/></button>
              <button type="button" className="indicator" data-slide="4" aria-pressed="false" aria-label="Mercedes Sprinter"><span/></button>
            </div>
          </div>

          <div className="hero-tag north-tag">
            <span className="north-pill" id="slideTag">Flagship</span>
            <strong id="slideSub">NYC &amp; Long Island · 24/7 dispatch</strong>
            <span id="slideKicker">FAMILY-RUN SINCE 2013</span>
          </div>

          <div className="hero-type north-type" aria-hidden="true">
            <span id="heroMaker">ROLLS-ROYCE</span>
            <strong id="heroModel">GHOST</strong>
          </div>

          <div className="car-deck north-car-deck" aria-hidden="true">
            <img className="hero-car active" id="carA" src="/images/hero-cutouts/slide-6.webp" width="1278" height="397" alt="" decoding="async" fetchPriority="high"/>
            <img className="hero-car" id="carB" src="/images/hero-cutouts/slide-7.webp" width="1210" height="387" alt="" decoding="async"/>
          </div>

          <div className="slide-nav north-slide-nav">
            <button type="button" id="prevSlide" aria-label="Previous vehicle">‹</button>
            <button type="button" id="nextSlide" aria-label="Next vehicle">›</button>
          </div>

          <h1 className="sr-only">Private chauffeur service across NYC and Long Island. Family-run since 2013. 12 vehicles from $80/hr.</h1>
          <span id="slideType" className="sr-only">Flagship</span>
          <span id="slideTitle" className="sr-only">Rolls-Royce Ghost</span>

          <div className="north-bottom">
            <div className="north-price-block">
              <div className="north-price-meta">
                <div><span>Fleet from</span><b>$80 /hr</b></div>
                <div><span>GMC Denali</span><b>$105 /hr</b></div>
              </div>
              <div className="north-price-main" id="slideRate">from $450 <span>/hr</span></div>
            </div>

            <div className="north-center-cta">
              <a className="north-btn-dark" id="heroCta" href="https://allcomfortlimo.com/book-now/">
                Book a ride <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="north-right-cta">
              <a className="north-btn-light" id="heroFind" href="/cars/">See fleet &amp; rates</a>
              <button type="button" className="north-heart-btn" id="heroFav" aria-pressed="false" aria-label="Save Rolls-Royce Ghost">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.5-9.5a5.5 5.5 0 0 1 9.5-4.2 5.5 5.5 0 0 1 9.5 4.2c-2 4.8-9.5 9.5-9.5 9.5z"/></svg>
              </button>
            </div>
          </div>
        </section>

        {/* ============================================================
            PRIVATE AVIATION FLIGHT-PATH TICKER MARQUEE
           ============================================================ */}
        <div className="flight-marquee" data-surface="dark" aria-hidden="true">
          <div className="flight-marquee-track">
            <span>TEB <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg> MANHATTAN</span>
            <span>ROLLS-ROYCE GHOST SERIES II</span>
            <span>JFK <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg> HAMPTONS</span>
            <span>MERCEDES-BENZ S-CLASS</span>
            <span>LGA <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg> MIDTOWN</span>
            <span>STRETCH LIMOUSINES</span>
            <span>EWR <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg> PRIVATE FBO</span>
            <span>MERCEDES SPRINTER VAN</span>
            <span>24/7 PRIVATE DISPATCH</span>
            <span>TEB <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg> MANHATTAN</span>
            <span>ROLLS-ROYCE GHOST SERIES II</span>
            <span>JFK <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg> HAMPTONS</span>
            <span>MERCEDES-BENZ S-CLASS</span>
            <span>LGA <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg> MIDTOWN</span>
            <span>STRETCH LIMOUSINES</span>
            <span>EWR <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg> PRIVATE FBO</span>
            <span>MERCEDES SPRINTER VAN</span>
            <span>24/7 PRIVATE DISPATCH</span>
          </div>
        </div>

        {/* ============================================================
            VERIFIED HERITAGE METRICS STRIP
           ============================================================ */}
        <div className="heritage-strip" data-surface="dark" aria-label="Service overview">
          <div className="heritage-item" data-reveal="">
            <strong>2013</strong>
            <span>Family-run in New York</span>
          </div>
          <div className="heritage-item" data-reveal="" data-reveal-delay="1">
            <strong>12</strong>
            <span>Chauffeured vehicles</span>
          </div>
          <div className="heritage-item" data-reveal="" data-reveal-delay="2">
            <strong>24/7</strong>
            <span>Live private dispatch</span>
          </div>
          <div className="heritage-item" data-reveal="" data-reveal-delay="3">
            <strong>28</strong>
            <span>Specialized services</span>
          </div>
        </div>

        {/* ============================================================
            PRIVATE CLASS — ROLLS-ROYCE, MERCEDES & LIMOUSINE SHOWCASE
           ============================================================ */}
        <section className="private-class grain-surface dot-matrix" id="privateClass" data-surface="dark">
          <div className="private-class-head" data-reveal="">
            <div>
              <p className="eyebrow">Private class · Tarmac to destination</p>
              <h2>Airport to <em>curbside</em>.</h2>
            </div>
            <p className="private-class-lead">From Teterboro FBO tail-number coordination to ceremonial arrivals in Rolls-Royce, Mercedes-Benz and stretch limousines.</p>
          </div>

          <div className="flight-arc-bar" aria-hidden="true" data-reveal="">
            <div className="arc-stop"><b>TEB</b><span>Teterboro FBO</span></div>
            <svg className="flight-arc-svg" viewBox="0 0 360 56" fill="none">
              <path className="arc-base" d="M 10 46 Q 180 -18 350 46"/>
              <path className="arc-pulse" d="M 10 46 Q 180 -18 350 46"/>
              <circle cx="10" cy="46" r="4" fill="#ffffff"/>
              <circle cx="350" cy="46" r="4" fill="#e5e7eb"/>
            </svg>
            <div className="arc-stop arc-stop--center"><b>JFK · LGA · EWR</b><span>Direct Terminal Meet</span></div>
            <svg className="flight-arc-svg" viewBox="0 0 360 56" fill="none">
              <path className="arc-base" d="M 10 46 Q 180 -18 350 46"/>
              <path className="arc-pulse arc-pulse--delay" d="M 10 46 Q 180 -18 350 46"/>
              <circle cx="10" cy="46" r="4" fill="#ffffff"/>
              <circle cx="350" cy="46" r="4" fill="#e5e7eb"/>
            </svg>
            <div className="arc-stop arc-stop--right"><b>NYC · LI</b><span>Private Arrival</span></div>
          </div>

          <div className="private-class-grid">
            <a className="pc-card beam-card beam-card--ambient" href="/cars/rolls-royce-ghost-series-ii/" data-reveal="">
              <div className="pc-media">
                <img src="/images/fleet-assets/photo-6.webp" width="1344" height="756" alt="Rolls-Royce Ghost Series II" loading="lazy" decoding="async"/>
                <span className="pc-badge">01 · Flagship</span>
              </div>
              <div className="pc-body">
                <p className="pc-kicker">Rolls-Royce</p>
                <h3>Ghost Series II</h3>
                <p>Ceremonial arrivals, galas and private aviation handoffs. 4-hour published minimum.</p>
                <div className="pc-foot">
                  <strong>$450 <span>/ hour</span></strong>
                  <span className="pc-arrow" aria-hidden="true">→</span>
                </div>
              </div>
            </a>

            <a className="pc-card beam-card" href="/cars/mercedes-benz-s-class/" data-reveal="" data-reveal-delay="1">
              <div className="pc-media">
                <img src="/images/fleet-assets/photo-7.webp" width="1344" height="756" alt="Mercedes-Benz S-Class" loading="lazy" decoding="async"/>
                <span className="pc-badge">02 · Executive</span>
              </div>
              <div className="pc-body">
                <p className="pc-kicker">Mercedes-Benz</p>
                <h3>S-Class Sedan</h3>
                <p>Whisper-quiet flagship cabin for up to 3 passengers, roadshows and airport transfers.</p>
                <div className="pc-foot">
                  <strong>$160 <span>/ hour</span></strong>
                  <span className="pc-arrow" aria-hidden="true">→</span>
                </div>
              </div>
            </a>

            <a className="pc-card beam-card" href="/cars/black-stretch-limousine/" data-reveal="" data-reveal-delay="2">
              <div className="pc-media">
                <img src="/images/fleet-assets/photo-3.webp" width="1344" height="756" alt="Black stretch limousine" loading="lazy" decoding="async"/>
                <span className="pc-badge">03 · Limousine</span>
              </div>
              <div className="pc-body">
                <p className="pc-kicker">All Comfort</p>
                <h3>Stretch Limousine</h3>
                <p>Extended coachbuilt cabin for 8–9 guests, weddings, nights out and red-carpet events.</p>
                <div className="pc-foot">
                  <strong>$250 <span>/ hour</span></strong>
                  <span className="pc-arrow" aria-hidden="true">→</span>
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* ============================================================
            UNIFIED CONSOLE — REQUEST QUOTE & BROWSE FLEET (TABBED)
           ============================================================ */}
        <section className="quick-finder grain-surface dot-matrix" id="quickFinder" data-surface="dark">
          <div className="finder-inner" data-reveal="">
            <div className="finder-head">
              <div>
                <p className="eyebrow">Plan &amp; reserve</p>
                <h2>Where are we <em>going</em>?</h2>
              </div>
              <div className="console-tabs" role="tablist" aria-label="Booking and fleet search">
                <button type="button" role="tab" id="tabQuote" className="console-tab is-active" aria-selected="true" aria-controls="panelQuote" data-console-tab="quote">Request a confirmed quote</button>
                <button type="button" role="tab" id="tabFleet" className="console-tab" aria-selected="false" aria-controls="panelFleet" data-console-tab="fleet">Browse fleet</button>
              </div>
            </div>

            <div className="finder-card beam-card">
              <div id="panelQuote" role="tabpanel" aria-labelledby="tabQuote" className="console-panel">
                <form id="ride">
                  <div className="booking-controls-row">
                    <div className="tabs">
                      <button type="button" aria-pressed="true">One way</button>
                      <button type="button" aria-pressed="false">Hourly</button>
                    </div>
                    <div className="airport-presets" aria-label="Quick airport pickup presets">
                      <span>Quick pickup</span>
                      <button type="button" data-airport="JFK International Airport">JFK</button>
                      <button type="button" data-airport="LaGuardia Airport">LGA</button>
                      <button type="button" data-airport="Newark Liberty International Airport">EWR</button>
                      <button type="button" data-airport="Teterboro Airport">TEB</button>
                    </div>
                  </div>

                  <div className="fields">
                    <label htmlFor="pickup">
                      Pick-up
                      <input id="pickup" name="pickup" required placeholder="Address or airport" list="airports"/>
                    </label>
                    <label id="end" htmlFor="dropoff">
                      Drop-off
                      <input id="dropoff" name="dropoff" required placeholder="Address or airport" list="airports"/>
                    </label>
                    <label htmlFor="day">
                      Pickup date
                      <input id="day" name="day" type="date" required/>
                    </label>
                    <label htmlFor="hour">
                      Time (New York)
                      <input id="hour" name="hour" type="time" required/>
                    </label>
                    <button className="button primary" type="submit">Review quote <span className="btn-arrow" aria-hidden="true">→</span></button>
                  </div>
                  <p className="form-note">Plan your ride here, then review an email quote request. For live pricing and reservations, use Book a ride.</p>
                </form>
                <datalist id="airports">
                  <option>JFK International Airport</option>
                  <option>LaGuardia Airport</option>
                  <option>Newark Liberty International Airport</option>
                  <option>Teterboro Airport</option>
                </datalist>
              </div>

              <div id="panelFleet" role="tabpanel" aria-labelledby="tabFleet" className="console-panel" hidden>
                <div className="finder-segments" role="group" aria-label="Quick category filter">
                  <button type="button" className="finder-seg active" data-quick-seg="" aria-pressed="true">All fleet</button>
                  <button type="button" className="finder-seg" data-quick-seg="SUV" aria-pressed="false">SUVs</button>
                  <button type="button" className="finder-seg" data-quick-seg="Sedan" aria-pressed="false">Luxury sedans</button>
                  <button type="button" className="finder-seg" data-quick-seg="Stretch" aria-pressed="false">Stretch limos</button>
                  <button type="button" className="finder-seg" data-quick-seg="Group" aria-pressed="false">Group &amp; vans</button>
                </div>

                <form id="finderForm">
                  <label htmlFor="quickType">
                    Vehicle type
                    <select id="quickType" name="type">
                      <option value="">Any type</option>
                      <option value="SUV">SUV</option>
                      <option value="Sedan">Luxury sedan</option>
                      <option value="Stretch">Stretch limo</option>
                      <option value="Group">Group &amp; specialty</option>
                    </select>
                  </label>
                  <label htmlFor="quickSeats">
                    Passengers
                    <select id="quickSeats" name="seats">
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
                    <select id="quickRate" name="rate">
                      <option value="450">Any budget</option>
                      <option value="100">Up to $100 / hr</option>
                      <option value="150">Up to $150 / hr</option>
                      <option value="250">Up to $250 / hr</option>
                      <option value="350">Up to $350 / hr</option>
                    </select>
                  </label>
                  <button className="button primary" type="submit" id="quickCount">Show 12 vehicles</button>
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
        </section>

        {/* ============================================================
            FEATURED COLLECTION — NORTHLANE STUDIO PEDESTAL SHOWCASE
           ============================================================ */}
        <section id="featured" className="featured" data-surface="light">
          <div className="featured-head" data-reveal="">
            <div>
              <p className="eyebrow">The collection</p>
              <h2>Our 12-vehicle <em>fleet</em>.</h2>
            </div>
            <a className="text-link" href="/cars/">View all 12 vehicles</a>
          </div>

          <div className="featured-filter-row" role="group" aria-label="Filter featured vehicles" data-reveal="">
            <button type="button" className="featured-pill active" data-feat-filter="All" aria-pressed="true">Featured</button>
            <button type="button" className="featured-pill" data-feat-filter="SUV" aria-pressed="false">SUVs</button>
            <button type="button" className="featured-pill" data-feat-filter="Group" aria-pressed="false">Group vans</button>
          </div>

          <div className="featured-grid">
            <article className="featured-card beam-card" data-feat-group="SUV" data-reveal="">
              <div className="featured-photo">
                <span className="featured-tag">Executive SUV</span>
                <button type="button" className="featured-fav" data-fav-idx="0" aria-pressed="false" aria-label="Save Cadillac Escalade SUV">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.5-9.5a5.5 5.5 0 0 1 9.5-4.2 5.5 5.5 0 0 1 9.5 4.2c-2 4.8-9.5 9.5-9.5 9.5z"/></svg>
                </button>
                <a href="/cars/cadillac-escalade-suv/" className="featured-img-link" aria-label="View Cadillac Escalade SUV">
                  <img src="/images/fleet-assets/photo-0.webp" alt="Cadillac Escalade SUV" width="1344" height="756" loading="lazy" decoding="async"/>
                </a>
              </div>
              <div className="featured-body">
                <h3>Cadillac Escalade SUV</h3>
                <div className="featured-chips">
                  <span>6 passengers</span>
                  <span>Starlight option</span>
                </div>
                <strong>$135 <small>/ hour</small></strong>
                <a className="featured-view" href="/cars/cadillac-escalade-suv/">View vehicle</a>
              </div>
            </article>

            <article className="featured-card beam-card" data-feat-group="SUV" data-reveal="" data-reveal-delay="1">
              <div className="featured-photo">
                <span className="featured-tag">SUV</span>
                <button type="button" className="featured-fav" data-fav-idx="1" aria-pressed="false" aria-label="Save Chevrolet Suburban">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.5-9.5a5.5 5.5 0 0 1 9.5-4.2 5.5 5.5 0 0 1 9.5 4.2c-2 4.8-9.5 9.5-9.5 9.5z"/></svg>
                </button>
                <a href="/cars/chevrolet-suburban/" className="featured-img-link" aria-label="View Chevrolet Suburban">
                  <img src="/images/fleet-assets/photo-1.webp" alt="Chevrolet Suburban" width="1344" height="756" loading="lazy" decoding="async"/>
                </a>
              </div>
              <div className="featured-body">
                <h3>Chevrolet Suburban</h3>
                <div className="featured-chips">
                  <span>6 passengers</span>
                  <span>Airport ready</span>
                </div>
                <strong>$95 <small>/ hour</small></strong>
                <a className="featured-view" href="/cars/chevrolet-suburban/">View vehicle</a>
              </div>
            </article>

            <article className="featured-card beam-card" data-feat-group="SUV" data-reveal="" data-reveal-delay="2">
              <div className="featured-photo">
                <span className="featured-tag">SUV</span>
                <button type="button" className="featured-fav" data-fav-idx="2" aria-pressed="false" aria-label="Save GMC Denali">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.5-9.5a5.5 5.5 0 0 1 9.5-4.2 5.5 5.5 0 0 1 9.5 4.2c-2 4.8-9.5 9.5-9.5 9.5z"/></svg>
                </button>
                <a href="/cars/gmc-denali/" className="featured-img-link" aria-label="View GMC Denali">
                  <img src="/images/fleet-assets/photo-2.webp" alt="GMC Denali" width="1344" height="756" loading="lazy" decoding="async"/>
                </a>
              </div>
              <div className="featured-body">
                <h3>GMC Denali</h3>
                <div className="featured-chips">
                  <span>6 passengers</span>
                  <span>Executive SUV</span>
                </div>
                <strong>$105 <small>/ hour</small></strong>
                <a className="featured-view" href="/cars/gmc-denali/">View vehicle</a>
              </div>
            </article>

            <article className="featured-card beam-card" data-feat-group="Group" data-reveal="" data-reveal-delay="3">
              <div className="featured-photo">
                <span className="featured-tag">Group van</span>
                <button type="button" className="featured-fav" data-fav-idx="8" aria-pressed="false" aria-label="Save Mercedes Sprinter van with washroom">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.5-9.5a5.5 5.5 0 0 1 9.5-4.2 5.5 5.5 0 0 1 9.5 4.2c-2 4.8-9.5 9.5-9.5 9.5z"/></svg>
                </button>
                <a href="/cars/mercedes-sprinter-van-with-washroom/" className="featured-img-link" aria-label="View Mercedes Sprinter van with washroom">
                  <img src="/images/fleet-assets/photo-8.webp" alt="Mercedes Sprinter van with washroom" width="1344" height="756" loading="lazy" decoding="async"/>
                </a>
              </div>
              <div className="featured-body">
                <h3>Mercedes Sprinter van with washroom</h3>
                <div className="featured-chips">
                  <span>12 passengers</span>
                  <span>Onboard washroom</span>
                </div>
                <strong>$250 <small>/ hour</small></strong>
                <a className="featured-view" href="/cars/mercedes-sprinter-van-with-washroom/">View vehicle</a>
              </div>
            </article>
          </div>
        </section>

        {/* ============================================================
            TRUST & DISPATCH OVERVIEW (Verified Facts Only)
           ============================================================ */}
        <section className="reviews-section" id="reviews" data-surface="light" aria-label="Service overview and verification">
          <div className="featured-head" data-reveal="">
            <div>
              <p className="eyebrow">Floral Park, New York · Est. 2013</p>
              <h2>Direct dispatch. Clear <em>rates</em>.</h2>
            </div>
            <a className="text-link" href="/contact-us/">Contact dispatch</a>
          </div>

          <div className="reviews-grid">
            <article className="review-card beam-card" data-reveal="">
              <h3>Family-run since 2013</h3>
              <p>Private chauffeur service based in Floral Park, New York. Ask dispatch directly for references or recent feedback on your trip type.</p>
            </article>

            <article className="review-card beam-card" data-reveal="" data-reveal-delay="1">
              <h3>24/7 live dispatch</h3>
              <p>Call (646) 839-9790 day or night for airport changes, private FBO tail-number updates, corporate schedules, or last-minute reservations.</p>
            </article>

            <article className="review-card beam-card" data-reveal="" data-reveal-delay="2">
              <h3>Published fleet pricing</h3>
              <p>Twelve vehicles ranging from $80/hr to $450/hr before taxes, tolls, gratuity, and congestion charges. GMC Denali is listed at $105/hr.</p>
            </article>
          </div>
        </section>

        {/* ============================================================
            ASYMMETRIC CONTRAST BENTO — NORTHLANE 01 / 02 / 03 / 04
           ============================================================ */}
        <section className="home-action-grid" data-surface="light">
          <div className="featured-head" data-reveal="">
            <div>
              <p className="eyebrow">Concierge tools</p>
              <h2>Plan, compare &amp; <em>reserve</em>.</h2>
            </div>
            <a className="text-link" href="/services/">Explore all services</a>
          </div>

          <div className="action-bento">
            <article className="action-tile action-dark grain-surface dot-matrix beam-card beam-card--ambient" data-reveal="">
              <span className="action-tile-num" aria-hidden="true">01 · ESTIMATOR</span>
              <h3>Know the hourly base rate <em>before</em> you reserve.</h3>
              <p>Select any of the twelve published vehicles, adjust duration against listed minimums, and preview the transparent base fare before taxes, tolls or gratuity.</p>
              <div className="bento-footer">
                <a href="/ride-estimator/" className="button primary">Open ride estimator <span className="btn-arrow" aria-hidden="true">→</span></a>
                <a href="/ride-estimator/" className="bento-circle-btn" aria-label="Go to hourly estimator">→</a>
              </div>
            </article>

            <article className="action-tile beam-card" data-reveal="" data-reveal-delay="1">
              <span className="action-tile-num" aria-hidden="true">02 · PLANNER</span>
              <h3>Plan a ride in four guided steps.</h3>
              <ul className="bento-checks">
                <li>Point-to-point, hourly or airport itinerary</li>
                <li>Optional child car seat &amp; starlight requests</li>
                <li>Ready-to-review dispatch email draft</li>
              </ul>
              <div className="bento-footer">
                <a href="/trip-planner/" className="button outline">Start planner</a>
                <a href="/trip-planner/" className="bento-circle-btn" aria-label="Start trip planner">→</a>
              </div>
            </article>

            <article className="action-tile beam-card" data-reveal="" data-reveal-delay="1">
              <span className="action-tile-num" aria-hidden="true">03 · OPTIONS</span>
              <h3>Choose the right arrangement.</h3>
              <p>Compare point-to-point airport transfers, flexible hourly wait-and-return charters, and special-occasion packages.</p>
              <div className="bento-option-list" aria-hidden="true">
                <div>Airport &amp; terminal transfers <span>Point-to-point</span></div>
                <div>Roadshows &amp; multi-stop days <span>Hourly</span></div>
                <div>Weddings, galas &amp; proms <span>Occasions</span></div>
              </div>
              <div className="bento-footer">
                <a href="/ride-options/" className="button outline">Compare ride types</a>
                <a href="/ride-options/" className="bento-circle-btn" aria-label="Compare ride types">→</a>
              </div>
            </article>

            <article className="action-tile action-stone beam-card" data-reveal="" data-reveal-delay="2">
              <span className="action-tile-num" aria-hidden="true">04 · COMPARISON</span>
              <h3>Compare up to three vehicles side by side.</h3>
              <p>Review published passenger capacities, base hourly rates and minimum booking hours on one clear sheet before calling dispatch.</p>
              <div className="bento-bars" aria-hidden="true">
                <div><span>Lincoln Aviator</span><span className="bento-bar" style={{width:'28%'}}/><b>$80</b></div>
                <div><span>Cadillac Escalade</span><span className="bento-bar" style={{width:'48%'}}/><b>$135</b></div>
                <div><span>Mercedes Sprinter</span><span className="bento-bar" style={{width:'74%'}}/><b>$250</b></div>
              </div>
              <div className="bento-footer">
                <a href="/compare/" className="button ink">Compare fleet <span className="btn-arrow" aria-hidden="true">→</span></a>
                <a href="/compare/" className="bento-circle-btn" aria-label="Compare fleet side by side">→</a>
              </div>
            </article>
          </div>
        </section>

        {/* ============================================================
            CORPORATE & PRIVATE AVIATION — BROOKLYN BRIDGE DUSK HERO
           ============================================================ */}
        <section id="corporate" className="corporate grain-surface" data-surface="dark">
          <div className="corporate-hero">
            <div className="corporate-visual" role="img" aria-label="Black Escalade in New York at dusk"/>
            <div className="corporate-copy" data-reveal="">
              <p className="eyebrow">Corporate &amp; group transportation</p>
              <h2>Move your business.<br/>Without the <em>friction</em>.</h2>
              <p>Executive travel, commercial &amp; private aviation connections, roadshows and coordinated group transport across New York and beyond.</p>
              <div className="hero-actions">
                <a className="button primary" href="/corporate-travel/">Explore corporate services <span className="btn-arrow" aria-hidden="true">→</span></a>
                <a className="button glass" href="tel:+16468399790">Request a quote</a>
              </div>
            </div>
          </div>

          <div className="corporate-cards">
            <article className="beam-card" data-reveal="">
              <span className="corp-num">01</span>
              <h3>Executive travel</h3>
              <p>Private sedans and SUVs for meetings, transfers and multi-stop business days.</p>
              <ul className="corp-checks">
                <li>Hourly wait-and-return availability</li>
                <li>Direct dispatch coordination</li>
              </ul>
              <a href="/corporate-travel/">Corporate travel <span aria-hidden="true">→</span></a>
            </article>
            <article className="beam-card" data-reveal="" data-reveal-delay="1">
              <span className="corp-num">02</span>
              <h3>Airport &amp; private aviation</h3>
              <p>Coordinate commercial terminal meet-and-greet or FBO pickup with tail-number tracking.</p>
              <ul className="corp-checks">
                <li>JFK, LGA, EWR, TEB &amp; HPN coverage</li>
                <li>Flight &amp; FBO handoff details</li>
              </ul>
              <a href="/pickup-from-private-jets/">Private jet pickups <span aria-hidden="true">→</span></a>
            </article>
            <article className="beam-card" data-reveal="" data-reveal-delay="2">
              <span className="corp-num">03</span>
              <h3>Teams &amp; events</h3>
              <p>Move a group together in comfort, from executive shuttles to weddings and galas.</p>
              <ul className="corp-checks">
                <li>Sprinter van (12) &amp; limo bus (25–30)</li>
                <li>Multi-vehicle event coordination</li>
              </ul>
              <a href="/sprinter-van-with-driver-nyc/">Group transportation <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </section>

        {/* ============================================================
            CONCIERGE SERVICE DIRECTORY (28 SPECIALIZED SERVICES)
           ============================================================ */}
        <section className="services" id="services" data-surface="light">
          <div className="section-intro" data-reveal="">
            <div>
              <p className="eyebrow">Where we drive</p>
              <h2>One fleet.<br/>Every New York <em>trip</em>.</h2>
            </div>
            <p>From early-morning departures to evenings worth remembering, find your exact ride, with a chauffeur who takes care of the details.</p>
          </div>

          <div className="directory" data-reveal="">
            <div className="directory-summary">
              <b>Explore 28 services</b>
              <label className="service-search-label" htmlFor="serviceSearch">Find a service</label>
              <input type="search" id="serviceSearch" name="serviceSearch" placeholder="Airport, wedding, Miami…"/>
            </div>

            <details className="category"><summary>Airports <span>6 services</span></summary>
              <div className="service-links">
                <a className="service-link beam-card" href="/airport-travel-meet-greet/"><h3>Airport transfers &amp; meet and greet</h3><p>Commercial airport pickups and drop-offs, flight monitoring, optional arrivals-hall meeting, luggage assistance.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/limo-transportation-jfk/"><h3>JFK airport car service</h3><p>All JFK terminals; service to NYC, Long Island, Westchester, NJ and CT. Published trip examples vary by vehicle and destination.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/westchester-airport-hpn-car-service/"><h3>Westchester Airport (HPN)</h3><p>White Plains commercial and private flight pickups; service to Westchester and Fairfield County.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/nyc-cruise-terminal-car-service/"><h3>Cruise terminal transfers</h3><p>Manhattan and Brooklyn cruise piers plus Bayonne; airport-to-pier and luggage-friendly transportation.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/laguardia-airport-car-service/"><h3>LaGuardia (LGA)</h3><p>All passenger terminals, real-time flight updates, optional inside meet-and-greet.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/newark-airport-car-service/"><h3>Newark Liberty (EWR)</h3><p>All terminals with flight tracking and optional inside pickup; NY, NJ and nearby states.</p><span className="text-link">Service details</span></a>
              </div>
            </details>

            <details className="category"><summary>Regional <span>7 services</span></summary>
              <div className="service-links">
                <a className="service-link beam-card" href="/limo-service-long-island-ny/"><h3>Long Island car &amp; limo</h3><p>Nassau and Suffolk communities; airport runs, local hourly rides, business and events.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/limo-service-manhattan-nyc/"><h3>Manhattan chauffeur service</h3><p>Hourly and point-to-point black car service for Manhattan, including business and airport travel.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/limo-service-bronx-ny/"><h3>Bronx car &amp; limo</h3><p>Local trips, airport rides, events, and premium SUVs; request the starlight Escalade.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/limo-service-brooklyn-ny/"><h3>Brooklyn car &amp; limo</h3><p>Borough-wide pickup, airport transfers, weddings, events, and hourly rides.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/limo-service-queens-ny/"><h3>Queens car &amp; limo</h3><p>Local car service including JFK and LGA, borough-wide and intercity rides.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/east-hampton-car-service/"><h3>East Hampton car service</h3><p>Door-to-door NYC/Hamptons travel, airport transfers, weekend and seasonal trips.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/baby-car-seat-limo-service/"><h3>Family car service / car seats</h3><p>Rear-facing, forward-facing and booster seat options; listed $25 per seat. Confirm family needs.</p><span className="text-link">Service details</span></a>
              </div>
            </details>

            <details className="category"><summary>Events <span>5 services</span></summary>
              <div className="service-links">
                <a className="service-link beam-card" href="/broadway-theater-district-car-service/"><h3>Broadway &amp; theater district</h3><p>Dinner/show arrangements, matinee transport, hourly wait-and-return, or separate transfers.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/proms-parties/"><h3>Proms &amp; parties</h3><p>Proms, birthdays, graduations, anniversaries, event shuttles, stretch limos and party buses.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/special-events/"><h3>Special events</h3><p>Sports, weddings, film and TV production, and guest transport.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/holiday-concert-long-weekend-limo/"><h3>Holiday, concerts &amp; weekends</h3><p>Christmas light tours, New Year&apos;s Eve, holiday airports, concerts, and group rides.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/wedding-limo-service-nyc/"><h3>Weddings</h3><p>Wedding party transport, couples&apos; cars, guest shuttles, family vehicles and event coordination.</p><span className="text-link">Service details</span></a>
              </div>
            </details>

            <details className="category"><summary>Private aviation <span>4 services</span></summary>
              <div className="service-links">
                <a className="service-link beam-card" href="/pickup-from-private-jets/"><h3>Private jet pickups</h3><p>FBO meetups and private-flight pickup; share flight or aircraft details with dispatch.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/teterboro-airport-car-service/"><h3>Teterboro Airport (TEB)</h3><p>FBO pickups/drop-offs; supply FBO name and tail number. Service across the NY metro area.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/hamptons-airport-car-service/"><h3>Hamptons airports</h3><p>East Hampton (HTO) and Gabreski (FOK) airport transfers, including South Fork destinations.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/newark-airport-private-jet-car-service/"><h3>Newark private aviation</h3><p>Signature Aviation FBO at EWR; use tail number or flight details to coordinate pickup.</p><span className="text-link">Service details</span></a>
              </div>
            </details>

            <details className="category"><summary>Business <span>4 services</span></summary>
              <div className="service-links">
                <a className="service-link beam-card" href="/corporate-travel/"><h3>Corporate travel</h3><p>Executive rides, airport transfers, meetings, conferences, corporate schedules and teams.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/business-logistics/"><h3>Business logistics</h3><p>Coordinated professional black-car transport for business clients; request exact requirements.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/sprinter-van-with-driver-nyc/"><h3>Sprinter van with driver</h3><p>Up to 12 guests, washroom, chauffeur; groups, corporate shuttles, weddings and productions.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/town-car-service-nyc/"><h3>Town car / black car</h3><p>Private executive cars and SUVs, airport runs, hourly business and leisure rides.</p><span className="text-link">Service details</span></a>
              </div>
            </details>

            <details className="category"><summary>Other cities <span>2 services</span></summary>
              <div className="service-links">
                <a className="service-link beam-card" href="/miami-car-service/"><h3>Miami chauffeur service</h3><p>Miami Beach, Brickell, Downtown, Coral Gables, MIA, FLL, OPF and PortMiami; confirm rate.</p><span className="text-link">Service details</span></a>
                <a className="service-link beam-card" href="/chicago-car-service/"><h3>Chicago chauffeur service</h3><p>The Loop, River North, Gold Coast, suburbs, ORD, MDW and PWK; route-specific quote.</p><span className="text-link">Service details</span></a>
              </div>
            </details>

            <p id="noServices" hidden>No matching services. Try another term.</p>
          </div>
        </section>

        {/* ============================================================
            STARLIGHT ESCALADE INTRO + INTERACTIVE 3D STUDIO
           ============================================================ */}
        <section className="tour-intro grain-surface" data-surface="dark">
          <div data-reveal="">
            <p className="eyebrow">On request</p>
            <h2>Meet the<br/><em>starlight</em> Escalade.</h2>
            <p>Step inside our starlight Escalade cabin view. Available upon request through live dispatch.</p>
            <a className="button primary" href="tel:+16468399790">Ask dispatch for this Escalade <span className="btn-arrow" aria-hidden="true">→</span></a>
          </div>
          <div className="cabin-preview beam-card" data-reveal="" data-reveal-delay="1">
            <img src="/images/cabin.webp" alt="Luxury SUV cabin with starlight ceiling" width="1774" height="887" loading="lazy"/>
            <span>Starlight interior · on request</span>
          </div>
        </section>

        <div id="tour" className="pending-tour" data-surface="dark">
          <div id="stage">
            <div id="screen" className="still">
              <canvas id="viewer" aria-label="Interactive Cadillac Escalade cabin tour"/>
            </div>
            <div className="tourTitle">
              <h2>Inside the Escalade</h2>
              <p id="hint">Drag to look around</p>
            </div>
            <div className="zoom" aria-label="Cabin view zoom">
              <button type="button" id="closer" aria-label="Zoom in">+</button>
              <button type="button" id="wider" aria-label="Zoom out">−</button>
              <button type="button" id="restore" aria-label="Reset view">↺</button>
            </div>
            <div className="dock">
              <div id="modes" role="group" aria-label="Cabin viewpoints">
                <button type="button" className="is-active">Left seat</button>
                <button type="button">Dashboard</button>
                <button type="button">Right seat</button>
                <button type="button">Starlights</button>
              </div>
              <input type="range" id="angle" step=".1" min="-145" max="145" aria-label="Look around the cabin"/>
            </div>
            <a className="reserve" href="/cars/">View fleet →</a>
          </div>
        </div>

        {/* ============================================================
            NEW YORK & LONG ISLAND COVERAGE + AIRPORT CODE GRID
           ============================================================ */}
        <section id="cities" className="destinations" data-surface="light">
          <div className="section-intro" data-reveal="">
            <div>
              <p className="eyebrow">Service area</p>
              <h2>New York, Long Island &amp; <em>private aviation</em>.</h2>
            </div>
            <p>Based at 130 Charles Street, Floral Park, NY. Serving all five NYC boroughs, Long Island, Westchester, New Jersey, Connecticut, and six regional airports.</p>
          </div>

          <div className="airport-code-grid" aria-label="Airports served">
            {[
              ['JFK','John F. Kennedy International','/limo-transportation-jfk/'],
              ['LGA','LaGuardia Airport','/laguardia-airport-car-service/'],
              ['EWR','Newark Liberty & FBO','/newark-airport-car-service/'],
              ['TEB','Teterboro Private Aviation','/teterboro-airport-car-service/'],
              ['HPN','Westchester County Airport','/westchester-airport-hpn-car-service/'],
              ['ISP','Long Island MacArthur','/limo-service-long-island-ny/']
            ].map(([code,name,href],i)=>(
              <a className="airport-code-card beam-card" href={href} key={code} data-reveal="" data-reveal-delay={String(Math.min(i,4))}>
                <strong>{code}</strong>
                <span>{name}</span>
              </a>
            ))}
          </div>

          <div className="cities-grid" data-reveal="">
            <a className="city beam-card" href="/limo-service-manhattan-nyc/"><b>Manhattan</b><p>Financial District, Midtown, Upper East &amp; West Side</p></a>
            <a className="city beam-card" href="/limo-service-long-island-ny/"><b>Long Island</b><p>Nassau &amp; Suffolk County, Floral Park base</p></a>
            <a className="city beam-card" href="/limo-service-brooklyn-ny/"><b>Brooklyn &amp; Queens</b><p>Borough-wide pickups, JFK &amp; LGA connections</p></a>
            <a className="city beam-card" href="/east-hampton-car-service/"><b>The Hamptons</b><p>East Hampton (HTO), Gabreski (FOK) &amp; South Fork</p></a>
          </div>
          <a className="button outline" href="tel:+16468399790">Confirm your route: (646) 839-9790</a>
        </section>

        <section className="home-faq-wrap" data-surface="light">
          <FAQ title="Frequently asked questions"/>
        </section>

        <dialog>
          <button type="button" className="dialog-close" aria-label="Close">×</button>
          <p className="eyebrow">Trip summary</p>
          <h3>Review your trip</h3>
          <p id="summary"/>
          <p>This opens your email app with a draft for dispatch. No ride is booked until confirmed.</p>
          <a className="button primary" id="email">Open email draft</a>
          <a className="button outline" id="whatsappQuote" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
          <a className="text-link" href="https://allcomfortlimo.com/book-now/">Use live booking instead</a>
        </dialog>
      </main>

      <SiteFooter/>
    </>
  );
}
