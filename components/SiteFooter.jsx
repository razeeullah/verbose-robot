import {bookingURL,reservationsURL} from '../lib/vehicles.js';

export default function SiteFooter(){
  return (
    <>
      <footer className="site-footer luxe-footer unified-footer grain-surface" id="contact" data-surface="dark">
        <section className="footer-hero">
          <div className="footer-hero-copy" data-reveal="">
            <p className="eyebrow">All Comfort Limousine · Floral Park, NY</p>
            <h2>Make the journey<br/>part of the <em>occasion</em>.</h2>
            <p>Private chauffeured travel across New York City, Long Island, private aviation FBOs and advertised markets beyond.</p>
            <div className="footer-cta-row">
              <a className="button primary" href={bookingURL}>Reserve your ride <span className="btn-arrow" aria-hidden="true">→</span></a>
              <a className="button glass" href="tel:+16468399790">(646) 839-9790</a>
            </div>
          </div>
          <div className="footer-showcase beam-card" data-reveal="">
            <img src="/images/hero-profile.webp" alt="Black Cadillac Escalade overlooking the Manhattan skyline" width="1672" height="941" loading="lazy"/>
            <span className="footer-showcase-caption">Cadillac Escalade ESV · New York</span>
          </div>
        </section>

        <div className="footer-links">
          <div className="footer-brand-col">
            <a className="brand brand--official" href="/">
              <img className="brand-logo brand-logo--footer" src="/images/brand/logo-ivory.png" width="1087" height="211" alt="All Comfort Limousine" loading="lazy" decoding="async"/>
            </a>
            <p>Family-run private chauffeur service since 2013.</p>
            <p>130 Charles Street<br/>Floral Park, NY 11001</p>
          </div>
          <div>
            <p className="eyebrow">Fleet</p>
            <a href="/cars/">Browse 12 vehicles</a>
            <a href="/compare/">Compare vehicles</a>
            <a href="/cars/?saved=1">Saved shortlist</a>
            <a href="/#tour">Escalade 3D studio</a>
          </div>
          <div>
            <p className="eyebrow">Services</p>
            <a href="/services/">All 28 services</a>
            <a href="/airport-travel-meet-greet/">Airport transfers</a>
            <a href="/corporate-travel/">Corporate travel</a>
            <a href="/wedding-limo-service-nyc/">Weddings &amp; events</a>
          </div>
          <div>
            <p className="eyebrow">Planning</p>
            <a href="/trip-planner/">Journey planner</a>
            <a href="/ride-estimator/">Hourly estimator</a>
            <a href="/ride-options/">Compare ride types</a>
            <a href={reservationsURL}>Reservations portal</a>
          </div>
          <div>
            <p className="eyebrow">Company</p>
            <a href="/who-we-are/">About us</a>
            <a href="/gallery/">Gallery</a>
            <a href="/cities-we-serve/">Destinations</a>
            <a href="/category/blog/">Travel guides</a>
            <a href="/faq/">FAQ</a>
            <a href="/contact-us/">Contact</a>
          </div>
          <div className="footer-dispatch-col">
            <p className="eyebrow">24/7 dispatch</p>
            <a href="tel:+16468399790">(646) 839-9790</a>
            <a href="mailto:allcomfortlimo@gmail.com">allcomfortlimo@gmail.com</a>
            <a href="/contact-us/">Location &amp; inquiry</a>
            <a href="https://www.instagram.com/allcomfortlimo_/reels/" target="_blank" rel="noreferrer">Instagram reels</a>
          </div>
        </div>

        <div className="footer-base">
          <span>All Comfort Limousine · Private Chauffeur Service</span>
          <span>Vehicle availability and final rates confirmed by dispatch.</span>
        </div>
      </footer>

      <a className="floating-call" href="tel:+16468399790" aria-label="24/7 dispatch — call All Comfort Limousine">
        <span className="dispatch-pulse" aria-hidden="true"/>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 3H3C2 13 11 22 21 21V16L16 14L13 16Q9 14 8 11L10 8L8 3Z"/></svg>
        <span>24/7 dispatch</span>
      </a>

      <div className="mobile-cta-bar" aria-label="Quick booking actions">
        <a className="mobile-cta-call" href="tel:+16468399790">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 3H3C2 13 11 22 21 21V16L16 14L13 16Q9 14 8 11L10 8L8 3Z"/></svg>
          <span>Call dispatch</span>
        </a>
        <a className="mobile-cta-book" href={bookingURL}>Book a ride</a>
      </div>
    </>
  );
}
