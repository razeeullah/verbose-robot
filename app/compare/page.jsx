import InnerLayout from '../../components/InnerLayout.jsx';
import VehicleCompare from '../../components/VehicleCompare.jsx';
import {pageMetadata} from '../../lib/seo.js';
export const metadata=pageMetadata('Compare Chauffeur Vehicles','Compare published rates, seating capacities and vehicle minimums for the All Comfort limousine fleet.','/compare/');
export default function Page(){return <InnerLayout name="Compare vehicles"><div className="inner-hero"><p className="eyebrow">Fleet comparison</p><h1>Find the right vehicle, side by side.</h1><p className="lead">Compare capacity, published hourly rates and listed minimums before checking availability.</p></div><VehicleCompare/></InnerLayout>}
