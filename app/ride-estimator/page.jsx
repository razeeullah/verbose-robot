import InnerLayout from '../../components/InnerLayout.jsx';
import RideEstimator from '../../components/RideEstimator.jsx';
import {pageMetadata} from '../../lib/seo.js';
export const metadata=pageMetadata('Chauffeur Ride Cost Estimator','Estimate a base hourly ride cost or prepare a point-to-point route request using All Comfort’s published fleet rates and minimums.','/ride-estimator/');
export default function Page(){return <InnerLayout name="Ride estimator"><div className="inner-hero"><p className="eyebrow">Ride calculator</p><h1>Estimate your ride cost.</h1><p className="lead">Select a vehicle to preview hourly base rates and published minimums, or set up a point-to-point route quote.</p></div><RideEstimator/></InnerLayout>}
