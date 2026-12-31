import InnerLayout from '../../components/InnerLayout.jsx';
import FAQ from '../../components/FAQ.jsx';
import {pageMetadata} from '../../lib/seo.js';
export const metadata=pageMetadata('Chauffeur Service FAQ','Answers about All Comfort limousine booking, hourly estimates, airport pickup, vehicle requirements and special requests.','/faq/');
export default function Page(){return <InnerLayout name="Frequently asked questions"><div className="inner-hero"><p className="eyebrow">Help &amp; dispatch</p><h1>Answers before you ride.</h1><p className="lead">Straight answers on rates, airport pickups, child seats, and cancellations. Call (646) 839-9790 anytime.</p></div><FAQ/><div className="inline-cta"><div><h3>Need a quick answer?</h3><p>Call dispatch 24/7 or send a message.</p></div><a className="button primary" href="tel:+16468399790">Call dispatch</a><a className="button outline" href="/contact-us/">Contact</a></div></InnerLayout>}
