import InnerLayout from '../../components/InnerLayout.jsx';
import RideEstimator from '../../components/RideEstimator.jsx';
import {pageMetadata} from '../../lib/seo.js';
export const metadata=pageMetadata('Hourly Chauffeur Ride Estimator','Estimate a base hourly ride cost using All Comfort’s published fleet rates and vehicle minimums. Check live rates for the final price.','/ride-estimator/');
export default function Page(){return <InnerLayout name="Ride estimator"><div className="inner-hero"><p className="eyebrow">Ride calculator</p><h1>Estimate your hourly cost.</h1><p className="lead">Pick a vehicle and number of hours to see the base fare before taxes, tolls, and gratuity.</p></div><RideEstimator/></InnerLayout>}
