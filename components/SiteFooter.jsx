import {bookingURL,reservationsURL,whatsappURL} from '../lib/vehicles.js';

export default function SiteFooter(){
  return (
    <>
      <footer className="site-footer luxe-footer unified-footer" id="contact" data-surface="dark">
        <section className="footer-hero">
          <div className="footer-hero-copy">
            <p className="eyebrow">All Comfort Limousine · Floral Park, NY</p>
            <h2>Ready when<br/>your plane <em>lands</em>.</h2>
            <p>Private chauffeured travel across New York City, Long Island, private aviation FBOs and select partner cities.</p>
            <div className="footer-cta-row">
              <a className="button primary" href={bookingURL}>Book a ride</a>
              <a className="button glass" href="tel:+16468399790">Call (646) 839-9790</a>
            </div>
          </div>
          <div className="footer-showcase">
            <img src="/images/hero-profile.webp" alt="Black Cadillac Escalade overlooking the Manhattan skyline" width="1672" height="941" loading="lazy" decoding="async"/>
            <span className="footer-showcase-caption">Cadillac Escalade ESV · New York</span>
          </div>
        </section>

        <div className="footer-links">
          <div className="footer-brand-col">
            <a className="brand brand--official" href="/" aria-label="All Comfort Limousine home">
              <img className="brand-logo brand-logo--footer" src="/images/brand/logo-ivory.png" width="1087" height="211" alt="All Comfort Limousine" loading="lazy" decoding="async"/>
            </a>
            <p>Family-run private chauffeur service since 2013.</p>
            <p>130 Charles Street<br/>Floral Park, NY 11001</p>
          </div>
          <div>
            <p className="eyebrow">Fleet</p>
            <a href="/cars/">Fleet and rates</a>
            <a href="/compare/">Compare vehicles</a>
            <a href="/cars/?saved=1">Saved vehicles</a>
            <a href="/gallery/">Gallery</a>
          </div>
          <div>
            <p className="eyebrow">Services</p>
            <a href="/services/">All 28 services</a>
            <a href="/airport-travel-meet-greet/">Airport transfers</a>
            <a href="/pickup-from-private-jets/">Private aviation</a>
            <a href="/corporate-travel/">Corporate travel</a>
            <a href="/wedding-limo-service-nyc/">Weddings and events</a>
          </div>
          <div>
            <p className="eyebrow">Planning</p>
            <a href="/trip-planner/">Trip planner</a>
            <a href="/ride-estimator/">Hourly estimator</a>
            <a href="/ride-options/">Ride options</a>
            <a href={reservationsURL}>Manage reservation</a>
          </div>
          <div>
            <p className="eyebrow">Company</p>
            <a href="/who-we-are/">About us</a>
            <a href="/cities-we-serve/">Service areas</a>
            <a href="/faq/">FAQ</a>
            <a href="/contact-us/">Contact</a>
          </div>
          <div className="footer-dispatch-col">
            <p className="eyebrow">Dispatch</p>
            <a href="tel:+16468399790">(646) 839-9790</a>
            <a href="mailto:info@allcomfortlimo.com">info@allcomfortlimo.com</a>
            <a href="/contact-us/">Location and directions</a>
            <a href="https://www.instagram.com/allcomfortlimo_/reels/" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">ALL COMFORT <span>LIMOUSINE</span></div>

        <div className="footer-base">
          <span>© 2027 All Comfort Limousine · Floral Park, NY</span>
          <span className="footer-policy-links">
            <a href="/privacy-policy/">Privacy Policy</a>
            <a href="/terms/">Terms of Service</a>
            <a href="/cancellation-policy/">Cancellation Policy</a>
          </span>
        </div>
      </footer>

      <div className="mobile-cta-bar" aria-label="Quick booking actions">
        <a className="mobile-cta-call" href="tel:+16468399790">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3H3C2 13 11 22 21 21V16L16 14L13 16Q9 14 8 11L10 8L8 3Z"/></svg>
          <span>Call dispatch</span>
        </a>
        <a className="mobile-cta-book" href={bookingURL}>Book a ride</a>
      </div>
    </>
  );
}
