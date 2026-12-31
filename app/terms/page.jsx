import InnerLayout from '../../components/InnerLayout.jsx';
import {pageMetadata} from '../../lib/seo.js';
import {bookingURL,dispatchEmail,dispatchPhone} from '../../lib/vehicles.js';

export const metadata=pageMetadata('Terms of Service | All Comfort Limousine','Booking terms, pricing inclusions, child seat fee, and flight coordination details for All Comfort Limousine.','/terms/');

export default function Terms(){
  return (
    <InnerLayout name="Terms of Service">
      <div className="inner-hero">
        <p className="eyebrow">Policies</p>
        <h1>Terms of Service</h1>
        <p className="lead">Key terms to review before booking private chauffeured transportation with All Comfort Limousine.</p>
      </div>
      <div className="inner-section">
        <section className="inner-block">
          <h2>Reservations and confirmation</h2>
          <p>Submitting an inquiry or email request does not confirm a reservation. A ride is confirmed only after dispatch or the online booking system issues a confirmation for your date, route, and vehicle.</p>
          <h2>Published rates and additional charges</h2>
          <p>Published hourly rates help compare vehicles before booking. Final charges may vary depending on applicable taxes, tolls, gratuity, congestion charges, parking, route specifics, and vehicle minimums where listed.</p>
          <h2>Child car seats</h2>
          <p>Rear-facing, forward-facing, and booster seat requests are available with a listed $25 per seat fee. Share the child&apos;s age, weight, and height in advance so dispatch can confirm availability and final cost.</p>
          <h2>Airport pickups and flight delays</h2>
          <p>Share your flight number, terminal or FBO name, and arrival time when booking. Flight monitoring helps dispatch adjust for schedule changes; please confirm any waiting time allowances with dispatch at booking.</p>
          <h2>Questions</h2>
          <p>Contact 24/7 dispatch at <a href="tel:+16468399790">{dispatchPhone}</a> or <a href={'mailto:'+dispatchEmail}>{dispatchEmail}</a>, or check live availability at <a href={bookingURL}>online booking</a>.</p>
        </section>
      </div>
    </InnerLayout>
  );
}
