import InnerLayout from '../../components/InnerLayout.jsx';
import ServiceDirectory from '../../components/ServiceDirectory.jsx';
import {pageMetadata} from '../../lib/seo.js';
export const metadata=pageMetadata('All Chauffeur & Limousine Services','Browse 28 All Comfort services across airport transfers, business transportation, weddings, regional rides and other cities.','/services/');
export default function Page(){return <InnerLayout name="Services"><div className="inner-hero"><p className="eyebrow">Where we drive</p><h1>28 services across New York.</h1><p className="lead">Airport pickups, private FBO transfers, corporate rides, weddings, and hourly hire across NYC and Long Island.</p></div><ServiceDirectory/></InnerLayout>}
