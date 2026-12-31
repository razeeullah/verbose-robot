import InnerLayout from '../../components/InnerLayout.jsx';
import FAQ from '../../components/FAQ.jsx';
import {pageMetadata} from '../../lib/seo.js';
export const metadata=pageMetadata('Chauffeur Service FAQ','Answers about All Comfort limousine booking, hourly estimates, airport pickup, vehicle requirements and special requests.','/faq/');
export default function Page(){return <InnerLayout name="Frequently asked questions"><div className="inner-hero"><p className="eyebrow">Help & dispatch</p><h1>Everything you need before the ride.</h1><p className="lead">Find practical answers, then check your exact ride with the official booking system or the dispatch team.</p></div><FAQ/><div className="inline-cta"><div><h3>Need a personal answer?</h3><p>Call live dispatch or prepare a message.</p></div><a className="button primary" href="tel:+16468399790">Call dispatch</a><a className="button outline" href="/contact-us/">Contact</a></div></InnerLayout>}
