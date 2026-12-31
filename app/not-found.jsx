import InnerLayout from '../components/InnerLayout.jsx';
import {bookingURL,dispatchPhone} from '../lib/vehicles.js';

export default function NotFound(){
  return (
    <InnerLayout name="Page not found">
      <div className="inner-hero">
        <p className="eyebrow">404</p>
        <h1>We could not find that page.</h1>
        <p className="lead">Explore our fleet, view services, or reach our 24/7 dispatch team directly.</p>
        <div className="inner-actions">
          <a className="button primary" href={bookingURL}>Book a ride</a>
          <a className="button outline" href="/cars/">See fleet and rates</a>
          <a className="text-link" href="tel:+16468399790">Call {dispatchPhone}</a>
        </div>
      </div>
    </InnerLayout>
  );
}
