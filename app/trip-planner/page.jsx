import InnerLayout from '../../components/InnerLayout.jsx';
import TripPlanner from '../../components/TripPlanner.jsx';
import {pageMetadata} from '../../lib/seo.js';
export const metadata=pageMetadata('Plan Your Chauffeur Ride','Share your pickup time, route, and vehicle preference in four quick steps. Call (646) 839-9790 anytime.','/trip-planner/');
export default function Page(){return <InnerLayout name="Trip planner"><div className="inner-hero"><p className="eyebrow">Trip request</p><h1>Plan your ride.</h1><p className="lead">Enter your route, passenger count, and vehicle choice. Dispatch confirms your exact rate and availability.</p></div><TripPlanner/></InnerLayout>}
