import InnerLayout from '../../components/InnerLayout.jsx';
import TripPlanner from '../../components/TripPlanner.jsx';
import {pageMetadata} from '../../lib/seo.js';
export const metadata=pageMetadata('Plan Your Chauffeur Ride','Prepare a private chauffeur trip request in four steps, then review your draft or use the official reservation flow.','/trip-planner/');
export default function Page(){return <InnerLayout name="Journey planner"><div className="inner-hero"><p className="eyebrow">Your next journey</p><h1>Make the ride yours.</h1><p className="lead">Plan your trip, choose a vehicle and review your request. Dispatch confirms the actual fare and availability.</p></div><TripPlanner/></InnerLayout>}
