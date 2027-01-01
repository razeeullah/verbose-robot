import InnerLayout from '../../components/InnerLayout.jsx';
import {pageMetadata} from '../../lib/seo.js';
import {dispatchEmail,dispatchPhone} from '../../lib/vehicles.js';

export const metadata=pageMetadata('Privacy Policy','How All Comfort Limousine handles trip inquiries, booking details, and device preferences.','/privacy-policy/');

export default function PrivacyPolicy(){
  return (
    <InnerLayout name="Privacy Policy">
      <div className="inner-hero">
        <p className="eyebrow">Policies</p>
        <h1>Privacy Policy</h1>
        <p className="lead">Plain-English summary of how All Comfort Limousine handles information shared through this website and when arranging a ride.</p>
      </div>
      <div className="inner-section">
        <section className="inner-block">
          <h2>Information you choose to share</h2>
          <p>When you contact dispatch by phone, email, or the trip request form, you share details such as your name, contact information, pickup and drop-off addresses, flight or FBO details, passenger count, and luggage needs. We use those details to respond to your inquiry and coordinate transportation.</p>
          <h2>Local storage and analytics</h2>
          <p>Saved vehicle shortlist selections are stored only in your browser&apos;s local storage on your device so you can revisit them later. This website does not set advertising cookies; when Google Analytics is enabled via a site measurement ID, first-party analytics cookies may collect aggregated usage and page-view metrics.</p>
          <h2>Online booking and third-party services</h2>
          <p>Online reservations are processed through our booking portal. Embedded maps on the Contact page load from Google Maps when you visit that page.</p>
          <h2>Questions or data requests</h2>
          <p>To ask about your information or request updates or deletion, email <a href={'mailto:'+dispatchEmail}>{dispatchEmail}</a> or call <a href="tel:+16468399790">{dispatchPhone}</a>.</p>
        </section>
      </div>
    </InnerLayout>
  );
}
