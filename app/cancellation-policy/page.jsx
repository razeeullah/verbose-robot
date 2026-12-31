import InnerLayout from '../../components/InnerLayout.jsx';
import {pageMetadata} from '../../lib/seo.js';
import {dispatchEmail,dispatchPhone,reservationsURL} from '../../lib/vehicles.js';

export const metadata=pageMetadata('Cancellation Policy | All Comfort Limousine','How to change or cancel a reservation with All Comfort Limousine dispatch.','/cancellation-policy/');

export default function CancellationPolicy(){
  return (
    <InnerLayout name="Cancellation Policy">
      <div className="inner-hero">
        <p className="eyebrow">Policies</p>
        <h1>Cancellation Policy</h1>
        <p className="lead">Contact our 24/7 dispatch team as early as possible if your travel plans change.</p>
      </div>
      <div className="inner-section">
        <section className="inner-block">
          <h2>Changes and cancellations</h2>
          <p>Cancellation notice windows and any applicable fees depend on the vehicle, trip type, and date confirmed at booking. Please confirm the exact cancellation terms for your reservation directly with dispatch before travel.</p>
          <h2>Flight delays and schedule updates</h2>
          <p>If your flight is delayed or lands early, call dispatch with your updated flight number or tail number so we can adjust staging where possible. Confirm waiting time charges and after-hours adjustments at booking.</p>
          <h2>How to update a booking</h2>
          <p>Manage an existing reservation through the <a href={reservationsURL}>reservations portal</a>, call <a href="tel:+16468399790">{dispatchPhone}</a>, or email <a href={'mailto:'+dispatchEmail}>{dispatchEmail}</a>.</p>
        </section>
      </div>
    </InnerLayout>
  );
}
